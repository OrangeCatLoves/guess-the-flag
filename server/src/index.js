// index.js
require('dotenv').config();
const express = require('express');
// The Discord bot is disabled (see the note at the bottom), so it is not loaded: requiring discord.js costs memory.
// const bot = require('./bot');
const api = require('./api');
const auth = require('./auth');
const http = require('http');
const { initSocket } = require('./socket');

const app = express();
const port = process.env.PORT || 3000;

// Behind Fly.io's (or Render's) proxy, req.ip would be the proxy for everyone and the login rate limit would be shared
// by all players. Trust one proxy hop so req.ip is the real client address.
app.set('trust proxy', 1);

// Health check for the host. It never touches the database, so it cannot wake a sleeping one.
app.get('/health', (req, res) => res.type('text').send('ok'));

const server = http.createServer(app);
initSocket(server);  // initialize socket.io with the server
server.listen(port, () => {
  console.log(`✅ API + Socket.IO server listening at http://localhost:${port}`);
});

// middleware
app.use(express.json());

// Dynamic CORS for all REST endpoints
const cors = require('cors');
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',')
  .map(u => u.trim());

app.use(cors({
  origin: (incomingOrigin, callback) => {
    if (!incomingOrigin) return callback(null, true);           // e.g. mobile apps, CLI
    if (allowedOrigins.includes(incomingOrigin)) 
      return callback(null, incomingOrigin);                    // reflect single origin
    callback(new Error('Not allowed by CORS'), false);
  },
  methods: ['GET','POST'],
  credentials: true
}));
// Flag images rarely change: let browsers cache them for a week (saves bandwidth, which is billed on the new host).
app.use('/assets', express.static('assets', { maxAge: '7d' }));
app.use('/auth', auth);  // mount auth routes
app.use('/api', api);

// Discord bot disabled for now (needs rework - uses different DB schema)
// Uncomment when ready to implement Discord integration
// (also restore the require('./bot') line near the top)
// bot.login(process.env.DISCORD_TOKEN);
