// src/soloGenreSocket.js
// Generic socket handler for all flag genre modes (countries, territories, etc.)
const { v4: uuidv4 } = require('uuid');
const { getGenreFlags, getGenreConfig } = require('./game');
const db = require('./db');
const { invalidateAll } = require('./cache');

/**
 * SOLO GENRE MODE CONFIG
 * Duration per genre in milliseconds
 */
const GENRE_DURATIONS = {
  countries: 180 * 1000,    // 180 seconds
  territories: 30 * 1000,   // 30 seconds
  japan: 30 * 1000,         // 30 seconds
  'us-states': 30 * 1000,   // 30 seconds
  european: 45 * 1000       // 45 seconds
};
const DEFAULT_DURATION_MS = 180 * 1000; // fallback

/** Scoring (streak only) */
const BASE_POINTS = 500; // base points per correct answer

// Streak multiplier: 1.0, 1.1, 1.2 ... cap 2.0
function streakMultiplier(streakCount) {
  return Math.min(1 + 0.1 * (streakCount - 1), 2.0);
}

// Skip penalties: 0.5, 0.75, 1.0, 1.25, ... cap 2.0
const SKIP_STEPS = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
function skipMultiplier(skipCount) {
  return SKIP_STEPS[Math.min(skipCount - 1, SKIP_STEPS.length - 1)];
}

/**
 * In-memory stores (shared across all genres)
 */
const genreSessions  = new Map(); // sessionId -> sessionState
const genreIntervals = new Map(); // sessionId -> intervalId
const socketToGenre  = new Map(); // socketId  -> sessionId
const clientToGenre  = new Map(); // clientId  -> sessionId
const genreHintUsage = new Map(); // sessionId -> Map<clientId, { round, revealed:Set, count }>

module.exports.registerSoloGenreHandlers = function registerSoloGenreHandlers(io) {
  io.on('connection', socket => {

    /**
     * Start a solo genre session
     * Uses verified user data from JWT middleware (socket.data.user)
     */
    socket.on('genre-start', ({ clientId, genre }) => {
      // Get verified user data from socket (set by JWT middleware)
      const verifiedUser = socket.data.user || {};
      const userId = verifiedUser.userId;

      // Validate genre
      const genreData = getGenreFlags(genre);
      if (!genreData || genreData.flags.length === 0) {
        return socket.emit('genre-error', `Invalid or empty genre: ${genre}`);
      }

      // Check for existing session
      let sessionId = clientToGenre.get(`${clientId}-${genre}`);
      if (sessionId && genreSessions.has(sessionId)) {
        socket.emit('genre-started', { sessionId, genre });
        return;
      }

      // Shuffle all flags for this genre
      const codes = genreData.flags.map(f => f.code);
      for (let i = codes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [codes[i], codes[j]] = [codes[j], codes[i]];
      }

      sessionId = uuidv4();
      const startedAt = Date.now();

      genreSessions.set(sessionId, {
        clientId,
        userId, // From verified JWT, not client-provided
        genre,
        startedAt,
        idx: 0,
        codes,
        score: 0,
        streak: 0,
        skipCount: 0,
        correct: new Set(),
        skipped: new Set()
      });

      clientToGenre.set(`${clientId}-${genre}`, sessionId);
      socketToGenre.set(socket.id, sessionId);
      socket.join(sessionId);

      startTimer(sessionId, io);
      socket.emit('genre-started', { sessionId, genre });
      emitCurrentFlag(sessionId, socket);
    });

    /**
     * Re-join after refresh
     */
    socket.on('join-genre', ({ sessionId, clientId, genre }) => {
      const sess = genreSessions.get(sessionId);
      if (!sess || sess.clientId !== clientId || sess.genre !== genre) return;

      socket.join(sessionId);
      socketToGenre.set(socket.id, sessionId);

      socket.emit('genre-rehydrate', {
        timeLeft: timeLeftSeconds(sess),
        idx: sess.idx,
        score: sess.score,
        genre: sess.genre
      });

      emitCurrentFlag(sessionId, socket);

      // Rehydrate any letters already revealed this round
      const usageMap = genreHintUsage.get(sessionId);
      if (usageMap) {
        const usage = usageMap.get(sess.clientId);
        if (usage && usage.round === sess.idx) {
          const name = sess.codes[sess.idx].replace(/-/g, ' ');
          const letters = name.split('');
          const mask = letters.map((c, i) =>
            usage.revealed.has(i)
              ? c.toUpperCase()
              : (/[A-Za-z]/.test(c) ? '_' : c)
          ).join('');
          socket.emit('genre-hint', {
            mask,
            used: usage.count
          });
        }
      }
    });

    /**
     * Submit guess
     */
    socket.on('genre-submit', ({ sessionId, guess }) => {
      const sess = genreSessions.get(sessionId);
      if (!sess) return;

      const genreData = getGenreFlags(sess.genre);
      const code = sess.codes[sess.idx];
      const meta = genreData.flagsByCode.get(code);
      if (!meta) return;

      const norm = guess.trim().toLowerCase();
      const isCorrect = meta.answers.some(a => a.toLowerCase() === norm);

      if (!isCorrect) {
        sess.streak = 0;
        return socket.emit('genre-wrong');
      }

      // Correct answer
      sess.streak += 1;
      const mult = streakMultiplier(sess.streak);
      const points = parseFloat((BASE_POINTS * mult).toFixed(2));
      sess.score = parseFloat((sess.score + points).toFixed(2));
      sess.correct.add(sess.idx);

      console.log(`[GENRE:${sess.genre}] Correct guess -> base=${BASE_POINTS}, streak=${sess.streak}, mult=${mult.toFixed(2)}, points=${points.toFixed(2)}, total=${sess.score.toFixed(2)}`);

      sess.idx += 1;

      socket.emit('genre-correct', {
        points,
        totalScore: sess.score,
        streak: sess.streak
      });

      emitCurrentFlag(sessionId, io.to(sessionId));
    });

    /**
     * Skip flag
     */
    socket.on('genre-skip', ({ sessionId }) => {
      const sess = genreSessions.get(sessionId);
      if (!sess) return;

      const genreData = getGenreFlags(sess.genre);
      const code = sess.codes[sess.idx];
      const meta = genreData.flagsByCode.get(code);

      sess.skipCount += 1;
      const mult = skipMultiplier(sess.skipCount);
      const penalty = parseFloat((BASE_POINTS * mult).toFixed(2));

      sess.score = Math.max(0, parseFloat((sess.score - penalty).toFixed(2)));
      sess.streak = 0;
      sess.skipped.add(sess.idx);

      console.log(`[GENRE:${sess.genre}] Skip -> base=${BASE_POINTS}, skipCount=${sess.skipCount}, mult=${mult.toFixed(2)}, penalty=${penalty.toFixed(2)}, total=${sess.score.toFixed(2)}`);

      socket.emit('genre-skipped', {
        penalty,
        totalScore: sess.score,
        skipCount: sess.skipCount,
        answer: (meta && meta.answers && meta.answers[0]) || code.replace(/-/g, ' ')
      });

      sess.idx += 1;
      emitCurrentFlag(sessionId, io.to(sessionId));
    });

    /**
     * Use hint
     */
    socket.on('genre-use-hint', ({ sessionId, clientId }) => {
      const sess = genreSessions.get(sessionId);
      if (!sess || sess.clientId !== clientId) return;

      let per = genreHintUsage.get(sessionId);
      if (!per) {
        per = new Map();
        genreHintUsage.set(sessionId, per);
      }

      let usage = per.get(clientId);
      if (!usage || usage.round !== sess.idx) {
        usage = { round: sess.idx, revealed: new Set(), count: 0 };
        per.set(clientId, usage);
      }

      if (usage.count >= 3) {
        return socket.emit('genre-hint-error', 'No more hints');
      }
      usage.count++;

      const name = sess.codes[sess.idx].replace(/-/g, ' ');
      const letters = name.split('');
      const letterCount = letters.filter(c => /[A-Za-z]/.test(c)).length;
      let toReveal;
      if (letterCount > 20) toReveal = 3;
      else if (letterCount > 10) toReveal = 2;
      else toReveal = 1;

      const available = letters
        .map((c, i) => i)
        .filter(i => /[A-Za-z]/.test(letters[i]) && !usage.revealed.has(i));
      const pick = Math.min(toReveal, available.length);
      for (let j = 0; j < pick; j++) {
        const idx = available.splice(Math.floor(Math.random() * available.length), 1)[0];
        usage.revealed.add(idx);
      }

      const mask = letters.map((c, i) =>
        usage.revealed.has(i)
          ? c.toUpperCase()
          : (/[A-Za-z]/.test(c) ? '_' : c)
      ).join('');

      const penalties = [50, 100, 200];
      const pen = penalties[usage.count - 1] || 0;
      sess.score = Math.max(0, +((sess.score - pen).toFixed(2)));

      socket.emit('genre-hint', {
        mask,
        used: usage.count,
        penalty: pen,
        totalScore: sess.score
      });
    });

    socket.on('disconnect', () => {
      const sessionId = socketToGenre.get(socket.id);
      if (sessionId) socketToGenre.delete(socket.id);
    });
  });
};

/**
 * Helpers
 */
function emitCurrentFlag(sessionId, emitter) {
  const sess = genreSessions.get(sessionId);
  if (!sess) return;

  const genreData = getGenreFlags(sess.genre);

  // Wrap around if ran out
  if (sess.idx >= sess.codes.length) {
    sess.idx = 0;
  }

  const code = sess.codes[sess.idx];
  const meta = genreData.flagsByCode.get(code);
  if (!meta) return;

  emitter.emit('genre-flag', {
    idx: sess.idx,
    flag: { code: meta.code, imagePath: meta.imagePath },
    genre: sess.genre
  });
}

function startTimer(sessionId, io) {
  const sess = genreSessions.get(sessionId);
  if (!sess) return;

  const iv = setInterval(() => {
    const left = timeLeftSeconds(sess);
    io.to(sessionId).emit('genre-timer', { timeLeft: left });
    if (left <= 0) {
      clearInterval(iv);
      genreIntervals.delete(sessionId);
      endGenreSession(sessionId, io);
    }
  }, 1000);

  genreIntervals.set(sessionId, iv);
}

async function endGenreSession(sessionId, io) {
  const sess = genreSessions.get(sessionId);
  if (!sess) return;

  io.to(sessionId).emit('genre-game-over', {
    score: sess.score,
    correctCount: sess.correct.size,
    skippedCount: sess.skipped.size,
    genre: sess.genre
  });

  // Update database for signed-in users
  const uid = parseInt(sess.userId, 10);
  if (!isNaN(uid)) {
    try {
      const config = getGenreConfig(sess.genre);
      await db.query(
        `UPDATE users
            SET ${config.dbLastScoreColumn} = $1,
                ${config.dbScoreColumn} = GREATEST(${config.dbScoreColumn}, $1)
          WHERE id = $2`,
        [sess.score, uid]
      );
      invalidateAll(); // scores changed: drop cached leaderboards and profiles
    } catch (err) {
      console.error(`Failed to update ${sess.genre} scores for user`, sess.userId, err);
    }
  }

  // Cleanup
  clearInterval(genreIntervals.get(sessionId));
  genreIntervals.delete(sessionId);
  genreHintUsage.delete(sessionId);
  genreSessions.delete(sessionId);
  clientToGenre.delete(`${sess.clientId}-${sess.genre}`);
}

function timeLeftSeconds(sess) {
  const duration = GENRE_DURATIONS[sess.genre] || DEFAULT_DURATION_MS;
  const elapsed = Date.now() - sess.startedAt;
  return Math.max(0, Math.floor((duration - elapsed) / 1000));
}
