// src/socket.js
const { Server }                    = require('socket.io')
const jwt                           = require('jsonwebtoken')
const { registerDuelHandlers }       = require('./duelSocket')
const { registerSoloHandlers }       = require('./soloSocket')
const { registerBlindfoldfHandlers } = require('./soloBlindfoldfSocket')
const { registerSoloGenreHandlers }  = require('./soloGenreSocket')

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET) {
  console.error('FATAL: JWT_SECRET environment variable is not set')
  process.exit(1)
}

function initSocket(server) {
  // Build an allow-list from the env var
  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map(u => u.trim());

  // Dynamic CORS origin function
  const originChecker = (incomingOrigin, callback) => {
    if (!incomingOrigin)
      return callback(null, true);              // allow tools like curl or mobile apps
    if (allowedOrigins.includes(incomingOrigin))
      return callback(null, incomingOrigin);    // echo back the single, valid origin
    callback(new Error('CORS not allowed'), false);
  };

  const io = new Server(server, {
    cors: {
      origin: originChecker,
      methods: ['GET','POST']
    }
  });

  // JWT Authentication Middleware
  io.use((socket, next) => {
    const token = socket.handshake.auth.token

    // Allow guest connections without token
    if (!token) {
      socket.data.user = { guest: true, username: null, userId: null }
      return next()
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET)
      socket.data.user = {
        userId: decoded.userId,
        username: decoded.username,
        guest: decoded.guest || false
      }
      next()
    } catch (err) {
      // Token invalid/expired - treat as guest
      console.warn(`[SOCKET] Invalid token from ${socket.id}: ${err.message}`)
      socket.data.user = { guest: true, username: null, userId: null }
      next()
    }
  })

  // wire up all game modes
  registerDuelHandlers(io)
  registerSoloHandlers(io)
  registerBlindfoldfHandlers(io)
  registerSoloGenreHandlers(io)

  return io
}

module.exports = { initSocket }
