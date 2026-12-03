// src/cache.js
// Tiny in-memory response cache for the read-only leaderboard and profile endpoints.
//
// Why: the unified leaderboard and profile ranks scan the whole users table, and a serverless database (Neon)
// bills for the time it is awake. Serving repeat visitors from memory lets the database sleep between real changes.
// Every code path that writes scores or creates users calls invalidateAll(), so rankings are never stale after a game.
//
// Only successful (200) responses are cached. Errors and 404s always go to the database.
const TTL_MS = Number(process.env.LEADERBOARD_CACHE_TTL_MS) || 10 * 60 * 1000
const MAX_ENTRIES = 500 // profile URLs are user-controlled, so cap memory use

const store = new Map() // key -> { body, expires }
let generation = 0 // bumped by invalidateAll(); stops an in-flight request from re-caching stale data

function get(key) {
  const hit = store.get(key)
  if (!hit) return null
  if (hit.expires <= Date.now()) {
    store.delete(key)
    return null
  }
  return hit
}

function set(key, body, ttlMs = TTL_MS) {
  if (store.size >= MAX_ENTRIES) store.delete(store.keys().next().value) // evict the oldest entry
  store.set(key, { body, expires: Date.now() + ttlMs })
}

function invalidateAll() {
  generation++
  store.clear()
}

// Express middleware: answer GET requests from memory, and remember successful JSON responses.
function cacheJson(ttlMs = TTL_MS) {
  return (req, res, next) => {
    if (req.method !== 'GET') return next()
    const key = req.originalUrl.toLowerCase() // includes ?page=N; usernames are case-insensitive
    const hit = get(key)
    if (hit) {
      res.set('X-Cache', 'HIT')
      return res.json(hit.body)
    }
    const startedAt = generation
    const send = res.json.bind(res)
    res.json = (body) => {
      if (res.statusCode === 200 && startedAt === generation) set(key, body, ttlMs)
      res.set('X-Cache', 'MISS')
      return send(body)
    }
    next()
  }
}

module.exports = { cacheJson, invalidateAll, get, set }
