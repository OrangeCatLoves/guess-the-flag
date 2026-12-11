// Regression tests for duel scoring.
// Boots the real duel handlers on a local Socket.IO server with a stubbed database, then plays as a normal and as a
// cheating client. Run with: npm test
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const http = require('http')
const { Server } = require('socket.io')
const { io: connect } = require('socket.io-client')

// Stub the database before the handlers load it: remember the flags of each new duel, never open a connection.
const duelFlags = new Map() // sessionId -> [flag codes]
const dbPath = require.resolve('../src/db')
require.cache[dbPath] = {
  id: dbPath,
  filename: dbPath,
  loaded: true,
  exports: {
    query: async (sql, params) => {
      if (sql.includes('INSERT INTO sessions')) duelFlags.set(params[0], JSON.parse(params[2]))
      return { rows: [] }
    }
  }
}

const { registerDuelHandlers } = require('../src/duelSocket')
const { flags } = require('../src/game')

// A clock the tests can move forward, so reaching round 2 does not mean waiting 25 seconds.
const realNow = Date.now
let clockOffset = 0
Date.now = () => realNow() + clockOffset

let ioServer
let url
const clients = []

before(async () => {
  const server = http.createServer()
  ioServer = new Server(server)
  ioServer.use((socket, next) => {
    // stands in for the JWT middleware
    socket.data.user = { userId: null, username: socket.handshake.auth.name, guest: true }
    next()
  })
  registerDuelHandlers(ioServer)
  await new Promise(resolve => server.listen(0, resolve))
  url = `http://localhost:${server.address().port}`
})

after(() => {
  clients.forEach(c => c.disconnect())
  ioServer.close()
})

function next(socket, event, matches = () => true) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`timed out waiting for "${event}"`)), 2000)
    const handler = data => {
      if (!matches(data)) return
      clearTimeout(timer)
      socket.off(event, handler)
      resolve(data)
    }
    socket.on(event, handler)
  })
}

async function startDuel() {
  clockOffset = 0
  const [a, b] = ['Alice', 'Bob'].map(name => connect(url, { auth: { name }, forceNew: true, transports: ['websocket'] }))
  clients.push(a, b)
  await Promise.all([next(a, 'connect'), next(b, 'connect')])
  a.emit('register')
  b.emit('register')

  const started = Promise.all([next(a, 'start-duel'), next(b, 'start-duel')])
  b.emit('accept-invite', { inviterSocketId: a.id })
  const [{ sessionId }] = await started

  const idA = `alice-${sessionId}`
  const joined = Promise.all([next(a, 'rehydrate-state'), next(b, 'rehydrate-state')])
  a.emit('join-session', { sessionId, clientId: idA })
  b.emit('join-session', { sessionId, clientId: `bob-${sessionId}` })
  await joined

  const answer = round => flags.find(f => f.code === duelFlags.get(sessionId)[round - 1]).answers[0]
  const guess = (socket, round) => socket.emit('submit-guess', { sessionId, round, guess: answer(round) })
  // The server's own record of Alice's score. Messages arrive in order, so everything sent earlier has been handled.
  const aliceScore = async () => {
    const state = next(a, 'rehydrate-state')
    a.emit('join-session', { sessionId, clientId: idA })
    return (await state).totalScore
  }
  return { a, b, sessionId, guess, aliceScore }
}

test('a correct answer in the live round scores up to 1500', async () => {
  const duel = await startDuel()
  const update = next(duel.a, 'score-update')
  duel.guess(duel.a, 1)
  const { totalScore } = await update
  assert.ok(totalScore > 1300 && totalScore <= 1500, `scored ${totalScore}`)
})

test('claiming a later round scores nothing', async () => {
  const duel = await startDuel()
  for (const round of [2, 3, 4, 5]) duel.guess(duel.a, round)
  assert.equal(await duel.aliceScore(), 0)
})

test('a round that has already ended scores nothing, and the live one still works', async () => {
  const duel = await startDuel()
  clockOffset = 26_000 // round 2 is now live
  duel.guess(duel.a, 1)
  assert.equal(await duel.aliceScore(), 0)

  const update = next(duel.a, 'score-update')
  duel.guess(duel.a, 2)
  assert.ok((await update).totalScore > 0)
})

test('resending a correct answer adds no points', async () => {
  const duel = await startDuel()
  const update = next(duel.a, 'score-update')
  duel.guess(duel.a, 1)
  const { totalScore } = await update

  for (let i = 0; i < 20; i++) duel.guess(duel.a, 1)
  assert.equal(await duel.aliceScore(), totalScore)
})

test('the hint penalty cannot be reset by asking for a hint on another round', async () => {
  const duel = await startDuel()
  for (let i = 0; i < 3; i++) {
    const hint = next(duel.a, 'hint-updated')
    duel.a.emit('use-hint', { sessionId: duel.sessionId, round: 1 })
    await hint
  }
  duel.a.emit('use-hint', { sessionId: duel.sessionId, round: 2 })

  const update = next(duel.a, 'score-update')
  duel.guess(duel.a, 1)
  const { totalScore } = await update
  // three hints cost 150 + 300 + 750, leaving at most 300 of the 1500
  assert.ok(totalScore <= 300, `scored ${totalScore} after using three hints`)
})

test('when both players answer, the duel moves on and round 2 scores', async () => {
  const duel = await startDuel()
  const roundTwo = next(duel.a, 'timer', t => t.round === 2)
  duel.guess(duel.a, 1)
  duel.guess(duel.b, 1)
  await roundTwo

  const update = next(duel.a, 'score-update')
  duel.guess(duel.a, 2)
  assert.ok((await update).totalScore > 2600)
})

test('malformed messages are ignored instead of crashing the server', async () => {
  const duel = await startDuel()
  // an exception inside a socket handler is uncaught, which would take the real server process down
  const crashes = []
  const onCrash = err => crashes.push(err.message)
  process.on('uncaughtException', onCrash)

  duel.a.emit('submit-guess', { sessionId: duel.sessionId, round: 1 })
  duel.a.emit('submit-guess', { sessionId: duel.sessionId, round: 1, guess: 42 })
  duel.a.emit('submit-guess')
  duel.a.emit('use-hint')
  const score = await duel.aliceScore()
  await new Promise(resolve => setTimeout(resolve, 50))
  process.off('uncaughtException', onCrash)

  assert.deepEqual(crashes, [])
  assert.equal(score, 0)
})
