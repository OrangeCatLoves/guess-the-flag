// Load test: N concurrent guest players, each in a solo Country Flags game, sending a guess every 0.8-1.5 s.
//
// It starts its own copy of the server with a throwaway secret and an unreachable database (guests never query it),
// so it cannot touch real data.
//
//   npm run loadtest                           default levels: 500, 1000, 2000, 3000 players
//   LEVELS=3000 HOLD=60 npm run loadtest       one level, measured for 60 seconds
const { spawn, execFile } = require('child_process')
const os = require('os')
const path = require('path')
const { io } = require('socket.io-client')
const answers = require('../assets/answers-countries.json')

const SERVER_DIR = path.join(__dirname, '..')
const LEVELS = (process.env.LEVELS || '500,1000,2000,3000').split(',').map(Number)
const HOLD = Number(process.env.HOLD || 30)
const PORT = Number(process.env.LOAD_PORT || 3998)
const API = `http://localhost:${PORT}`

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

function percentile(values, p) {
  if (!values.length) return NaN
  const sorted = [...values].sort((x, y) => x - y)
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * p))]
}

function startServer() {
  return new Promise((resolve, reject) => {
    const env = {
      ...process.env,
      PORT: String(PORT),
      JWT_SECRET: 'load-test-only',
      DATABASE_URL: 'postgresql://nobody:x@127.0.0.1:1/none',
      FRONTEND_URL: 'http://localhost:5173'
    }
    const child = spawn(process.execPath, ['src/index.js'], { cwd: SERVER_DIR, env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })
    let output = ''
    let ready = false
    const timer = setTimeout(() => reject(new Error('server did not start')), 30000)
    const onData = chunk => {
      if (ready) return // keep reading so the server never blocks on a full pipe
      output += chunk
      if (output.includes('listening at')) {
        ready = true
        clearTimeout(timer)
        resolve(child)
      }
    }
    child.stdout.on('data', onData)
    child.stderr.on('data', onData)
  })
}

// resident memory of the server process, in MB
function memoryMB(pid) {
  const windows = process.platform === 'win32'
  const [cmd, args] = windows
    ? ['powershell', ['-NoProfile', '-Command', `[int]((Get-Process -Id ${pid}).WorkingSet64 / 1MB)`]]
    : ['ps', ['-o', 'rss=', '-p', String(pid)]]
  return new Promise(resolve => {
    execFile(cmd, args, { windowsHide: true }, (err, out) => {
      const value = parseFloat(out)
      resolve(err || Number.isNaN(value) ? 0 : windows ? value : value / 1024)
    })
  })
}

async function runLevel(players) {
  const server = await startServer()
  const latencies = []
  const sockets = []
  let measuring = false

  function addPlayer(i) {
    const socket = io(API, { transports: ['websocket'], auth: { token: null }, reconnection: false, forceNew: true })
    let sessionId = null
    let code = null
    let sentAt = 0

    const guessLater = correct => setTimeout(() => {
      if (!socket.connected || !sessionId || !code) return
      sentAt = performance.now()
      socket.emit('genre-submit', { sessionId, guess: correct ? answers[code][0] : 'not-a-flag' })
    }, 800 + Math.random() * 700)

    const answered = () => {
      if (sentAt && measuring) latencies.push(performance.now() - sentAt)
      sentAt = 0
    }

    socket.on('connect', () => socket.emit('genre-start', { clientId: `load-${players}-${i}-${Date.now()}`, genre: 'countries' }))
    socket.on('genre-started', data => { sessionId = data.sessionId })
    socket.on('genre-flag', data => { code = data.flag.code; guessLater(Math.random() < 0.8) })
    socket.on('genre-correct', answered)
    socket.on('genre-wrong', () => { answered(); guessLater(true) })
    sockets.push(socket)
  }

  // ramp up: 50 players every 100 ms
  for (let i = 0; i < players; i += 50) {
    for (let j = i; j < Math.min(players, i + 50); j++) addPlayer(j)
    await sleep(100)
  }
  await sleep(4000) // let it settle

  measuring = true
  const startedAt = Date.now()
  let peakMemory = 0
  while (Date.now() - startedAt < HOLD * 1000) {
    await sleep(3000)
    peakMemory = Math.max(peakMemory, await memoryMB(server.pid))
  }
  measuring = false
  const seconds = (Date.now() - startedAt) / 1000
  const stillConnected = sockets.filter(s => s.connected).length

  sockets.forEach(s => s.disconnect())
  server.kill()
  await sleep(1500)

  const ms = p => Number(percentile(latencies, p).toFixed(1))
  return {
    players,
    dropped: players - stillConnected,
    'guesses/s': Math.round(latencies.length / seconds),
    'p50 ms': ms(0.5),
    'p95 ms': ms(0.95),
    'p99 ms': ms(0.99),
    'server MB': Math.round(peakMemory)
  }
}

async function main() {
  console.log(`${os.cpus()[0].model.trim()}, ${os.cpus().length} threads, Node ${process.version}`)
  console.log(`Players and server on the same machine; each level measured for ${HOLD} s.\n`)
  const results = []
  for (const players of LEVELS) {
    console.log(`running ${players} players...`)
    results.push(await runLevel(players))
  }
  console.table(results)
  process.exit(0)
}

main().catch(err => {
  console.error('load test failed:', err.message)
  process.exit(1)
})
