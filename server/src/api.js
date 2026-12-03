// api.js
const express = require('express');
const router  = express.Router();
const db      = require('./db');
const { flags } = require('./game');
const { getRandomFlag } = require('./game');
const { cacheJson } = require('./cache');

// Leaderboards and profiles are read-only, expensive and identical for every visitor, so serve them from memory
// (see cache.js). Every code path that writes scores or creates users calls invalidateAll(), so they are never stale.
router.use('/leaderboard', cacheJson());
router.use('/profile', cacheJson());

router.get('/random-flag', (req, res) => {
  const flag = getRandomFlag();
  res.json(flag);
});


router.get('/session/:id', async (req, res) => {
  const id = req.params.id;
  if (!id || id === 'undefined') {
    return res.status(400).json({ error: 'Session ID is required' });
  }
  if (!/^[0-9a-fA-F\-]{36}$/.test(id)) {
    return res.status(400).json({ error: 'Invalid session ID format' });
  }

  try {
    const { rows } = await db.query(
      `SELECT flag_codes, started_at
         FROM sessions
        WHERE id = $1`,
      [id]
    );
    if (!rows.length) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const { flag_codes: codes, started_at: startedAt } = rows[0];
    if (!Array.isArray(codes) || codes.length !== 5) {
      return res.status(500).json({ error: 'Bad session flag data' });
    }

    // Now build an array of 5 flag objects, each carrying an array of hint‐strings
    const flagsData = codes.map(code => {
      const meta = flags.find(f => f.code === code) || {};
      const raw = meta.hints || {}; // this was the object from hints.json

      // turn that object into exactly the strings your frontend expects:
      const hintArr = [];
      if (raw.population)    hintArr.push(`Population: ${raw.population}`);
      if (raw.last_letter)   hintArr.push(`Last letter: ${raw.last_letter}`);
      if (raw.word_count != null) hintArr.push(`Word count: ${raw.word_count}`);
      if (raw.capital)       hintArr.push(`Capital: ${raw.capital}`);
      if (raw.word_size)     hintArr.push(`Word size: ${raw.word_size}`);

      return {
        code,
        imagePath: meta.imagePath || '',
        hints: hintArr
      };
    });

    return res.json({
      id,
      startedAt,
      flags: flagsData
    });
  } catch (err) {
    console.error('Session load error:', err);
    return res.status(500).json({ error: 'Could not load session' });
  }
});

router.post('/session/:id/guess', async (req, res) => {
  const { guess, hintsUsed } = req.body;   // `{ guess: "Afghanistan", hintsUsed: 2 }`
  // 1) load your session
  const { rows } = await db.query(
    'SELECT * FROM sessions WHERE id=$1',
    [req.params.id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Session not found' });
  const session = rows[0];

  // 2) score it
  const correct = session.flag_code.toLowerCase() === guess.toLowerCase();
  const baseScore = correct ? 100 : 0;        // example: 100 for correct
  const penalty   = hintsUsed * 10;          // −10 per hint
  const score     = Math.max(baseScore - penalty, 0);

  // 3) update DB
  await db.query(
    `UPDATE sessions
     SET ended_at = NOW(),
         hints_used = $1,
         correct    = $2,
         score      = $3
     WHERE id = $4`,
    [hintsUsed, correct, score, req.params.id]
  );

  // 4) bump player total
  if (correct) {
    await db.query(
      `UPDATE players
         SET total_score = total_score + $1
       WHERE discord_id = $2`,
      [score, session.discord_id]
    );
  }

  // 5) respond
  res.json({ correct, score });
});

router.get('/leaderboard/solo', async (req, res) => {
  const page  = Math.max(parseInt(req.query.page,10)||1,1)
  const limit = 50, offset = (page-1)*limit

  try {
    // 1) total count
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    // 2) page of entries
    const { rows: entries } = await db.query(
      `SELECT username, best_solo_score, last_best_solo_score
         FROM users
        ORDER BY best_solo_score DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('Solo leaderboard error', err)
    res.status(500).json({ error: 'Could not load solo leaderboard' })
  }
})

// GET /api/leaderboard/duel?page=N
router.get('/leaderboard/duel', async (req, res) => {
  const page  = Math.max(parseInt(req.query.page,10)||1,1)
  const limit = 50, offset = (page-1)*limit

  try {
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    const { rows: entries } = await db.query(
      `SELECT username, duel_victories, duel_games_played
         FROM users
        ORDER BY duel_victories DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('Duel leaderboard error', err)
    res.status(500).json({ error: 'Could not load duel leaderboard' })
  }
})

// GET /api/leaderboard/blindfold?page=N
router.get('/leaderboard/blindfold', async (req, res) => {
  const page  = Math.max(parseInt(req.query.page, 10) || 1, 1)
  const limit = 50, offset = (page - 1) * limit

  try {
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    const { rows: entries } = await db.query(
      `SELECT username, best_blindfold_score, last_best_blindfold_score
         FROM users
        ORDER BY best_blindfold_score DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('Blindfold leaderboard error', err)
    res.status(500).json({ error: 'Could not load blindfold leaderboard' })
  }
})

// GET /api/leaderboard/territories?page=N
router.get('/leaderboard/territories', async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1)
  const limit = 50, offset = (page - 1) * limit

  try {
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    const { rows: entries } = await db.query(
      `SELECT username, best_territories_score, last_best_territories_score
         FROM users
        ORDER BY best_territories_score DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('Territories leaderboard error', err)
    res.status(500).json({ error: 'Could not load territories leaderboard' })
  }
})

// GET /api/leaderboard/japan?page=N
router.get('/leaderboard/japan', async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1)
  const limit = 50, offset = (page - 1) * limit

  try {
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    const { rows: entries } = await db.query(
      `SELECT username, best_japan_score, last_best_japan_score
         FROM users
        ORDER BY best_japan_score DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('Japan leaderboard error', err)
    res.status(500).json({ error: 'Could not load japan leaderboard' })
  }
})

// GET /api/leaderboard/us-states?page=N
router.get('/leaderboard/us-states', async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1)
  const limit = 50, offset = (page - 1) * limit

  try {
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    const { rows: entries } = await db.query(
      `SELECT username, best_us_states_score, last_best_us_states_score
         FROM users
        ORDER BY best_us_states_score DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('US States leaderboard error', err)
    res.status(500).json({ error: 'Could not load us-states leaderboard' })
  }
})

// GET /api/leaderboard/european?page=N
router.get('/leaderboard/european', async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1)
  const limit = 50, offset = (page - 1) * limit

  try {
    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    const { rows: entries } = await db.query(
      `SELECT username, best_european_score, last_best_european_score
         FROM users
        ORDER BY best_european_score DESC
        LIMIT $1 OFFSET $2`,
      [limit, offset]
    )

    res.json({ page, total, entries })
  } catch (err) {
    console.error('European leaderboard error', err)
    res.status(500).json({ error: 'Could not load european leaderboard' })
  }
})

// GET /api/leaderboard/unified?page=N
// Unified leaderboard: raw sum of all solo genres + blindfold + normalized duel
// Duel is normalized to contribute ~20-25% of total score for active players
router.get('/leaderboard/unified', async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1)
  const limit = 50, offset = (page - 1) * limit

  try {
    // Duel normalization: capped at 100 wins, multiplied by win rate
    // Multiplier of 35000 makes duel ~20-25% of total for active players
    const DUEL_CAP = 100
    const DUEL_MULTIPLIER = 35000

    const totalRes = await db.query(`SELECT COUNT(*) FROM users`)
    const total = parseInt(totalRes.rows[0].count, 10)

    // Fetch all user scores
    const { rows: users } = await db.query(`
      SELECT
        username,
        duel_victories,
        duel_games_played,
        best_solo_score,
        best_blindfold_score,
        best_territories_score,
        best_japan_score,
        best_us_states_score,
        best_european_score
      FROM users
    `)

    // Calculate unified score for each user
    const scoredUsers = users.map(user => {
      // Duel score: (capped victories / cap) * win rate * multiplier
      const victories = user.duel_victories || 0
      const gamesPlayed = user.duel_games_played || 0
      const winRate = gamesPlayed > 0 ? victories / gamesPlayed : 0
      const cappedVictories = Math.min(victories, DUEL_CAP)
      const duelScore = (cappedVictories / DUEL_CAP) * winRate * DUEL_MULTIPLIER

      // Solo scores (raw addition - time limits already proportional to flag counts)
      const soloCountries = user.best_solo_score || 0
      const soloTerritories = user.best_territories_score || 0
      const soloJapan = user.best_japan_score || 0
      const soloUSStates = user.best_us_states_score || 0
      const soloEuropean = user.best_european_score || 0

      // Blindfold score (raw)
      const blindfoldScore = user.best_blindfold_score || 0

      // Unified score: raw sum of all modes
      const unifiedScore = soloCountries + soloTerritories + soloJapan +
                          soloUSStates + soloEuropean + blindfoldScore + duelScore

      return {
        username: user.username,
        unified_score: Math.round(unifiedScore * 100) / 100,
        duel_victories: victories,
        duel_games_played: gamesPlayed,
        win_rate: gamesPlayed > 0 ? Math.round(winRate * 100) : 0,
        best_solo_score: soloCountries,
        best_blindfold_score: blindfoldScore,
        best_territories_score: soloTerritories,
        best_japan_score: soloJapan,
        best_us_states_score: soloUSStates,
        best_european_score: soloEuropean
      }
    })

    // Sort by unified score descending
    scoredUsers.sort((a, b) => b.unified_score - a.unified_score)

    // Paginate
    const entries = scoredUsers.slice(offset, offset + limit)

    res.json({ page, total, entries })
  } catch (err) {
    console.error('Unified leaderboard error', err)
    res.status(500).json({ error: 'Could not load unified leaderboard' })
  }
})

// GET /api/profile/:username
// Fetch user profile with stats and ranks
router.get('/profile/:username', async (req, res) => {
  const { username } = req.params

  try {
    // 1) Get user data
    const { rows: userRows } = await db.query(
      `SELECT
        id, username, created_at,
        duel_victories, duel_games_played,
        best_solo_score, last_best_solo_score,
        best_blindfold_score, last_best_blindfold_score,
        best_territories_score, last_best_territories_score,
        best_japan_score, last_best_japan_score,
        best_us_states_score, last_best_us_states_score,
        best_european_score, last_best_european_score
      FROM users
      WHERE LOWER(username) = LOWER($1)`,
      [username]
    )

    if (!userRows.length) {
      return res.status(404).json({ error: 'User not found' })
    }

    const user = userRows[0]

    // 2) Calculate ranks for each leaderboard
    const rankQueries = await Promise.all([
      // Solo Countries rank
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE best_solo_score > $1`,
        [user.best_solo_score || 0]
      ),
      // Territories rank
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE best_territories_score > $1`,
        [user.best_territories_score || 0]
      ),
      // Japan rank
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE best_japan_score > $1`,
        [user.best_japan_score || 0]
      ),
      // US States rank
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE best_us_states_score > $1`,
        [user.best_us_states_score || 0]
      ),
      // European rank
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE best_european_score > $1`,
        [user.best_european_score || 0]
      ),
      // Blindfold rank
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE best_blindfold_score > $1`,
        [user.best_blindfold_score || 0]
      ),
      // Duel rank (by victories)
      db.query(
        `SELECT COUNT(*) + 1 as rank FROM users WHERE duel_victories > $1`,
        [user.duel_victories || 0]
      ),
      // Total users count
      db.query(`SELECT COUNT(*) as total FROM users`)
    ])

    const totalUsers = parseInt(rankQueries[7].rows[0].total, 10)

    // 3) Calculate unified score and rank
    const DUEL_CAP = 100
    const DUEL_MULTIPLIER = 35000

    const victories = user.duel_victories || 0
    const gamesPlayed = user.duel_games_played || 0
    const winRate = gamesPlayed > 0 ? victories / gamesPlayed : 0
    const cappedVictories = Math.min(victories, DUEL_CAP)
    const duelScore = (cappedVictories / DUEL_CAP) * winRate * DUEL_MULTIPLIER

    const unifiedScore = (user.best_solo_score || 0) +
                        (user.best_territories_score || 0) +
                        (user.best_japan_score || 0) +
                        (user.best_us_states_score || 0) +
                        (user.best_european_score || 0) +
                        (user.best_blindfold_score || 0) +
                        duelScore

    // Calculate unified rank
    const { rows: allUsers } = await db.query(`
      SELECT
        duel_victories, duel_games_played,
        best_solo_score, best_blindfold_score,
        best_territories_score, best_japan_score,
        best_us_states_score, best_european_score
      FROM users
    `)

    let unifiedRank = 1
    for (const u of allUsers) {
      const uVictories = u.duel_victories || 0
      const uGames = u.duel_games_played || 0
      const uWinRate = uGames > 0 ? uVictories / uGames : 0
      const uCapped = Math.min(uVictories, DUEL_CAP)
      const uDuelScore = (uCapped / DUEL_CAP) * uWinRate * DUEL_MULTIPLIER

      const uUnified = (u.best_solo_score || 0) +
                      (u.best_territories_score || 0) +
                      (u.best_japan_score || 0) +
                      (u.best_us_states_score || 0) +
                      (u.best_european_score || 0) +
                      (u.best_blindfold_score || 0) +
                      uDuelScore

      if (uUnified > unifiedScore) unifiedRank++
    }

    // 4) Build response
    res.json({
      username: user.username,
      createdAt: user.created_at,
      totalUsers,
      stats: {
        unified: {
          score: Math.round(unifiedScore * 100) / 100,
          rank: unifiedRank
        },
        solo: {
          countries: {
            best: user.best_solo_score || 0,
            last: user.last_best_solo_score || 0,
            rank: parseInt(rankQueries[0].rows[0].rank, 10)
          },
          territories: {
            best: user.best_territories_score || 0,
            last: user.last_best_territories_score || 0,
            rank: parseInt(rankQueries[1].rows[0].rank, 10)
          },
          japan: {
            best: user.best_japan_score || 0,
            last: user.last_best_japan_score || 0,
            rank: parseInt(rankQueries[2].rows[0].rank, 10)
          },
          usStates: {
            best: user.best_us_states_score || 0,
            last: user.last_best_us_states_score || 0,
            rank: parseInt(rankQueries[3].rows[0].rank, 10)
          },
          european: {
            best: user.best_european_score || 0,
            last: user.last_best_european_score || 0,
            rank: parseInt(rankQueries[4].rows[0].rank, 10)
          }
        },
        blindfold: {
          best: user.best_blindfold_score || 0,
          last: user.last_best_blindfold_score || 0,
          rank: parseInt(rankQueries[5].rows[0].rank, 10)
        },
        duel: {
          victories: victories,
          gamesPlayed: gamesPlayed,
          winRate: gamesPlayed > 0 ? Math.round(winRate * 100) : 0,
          rank: parseInt(rankQueries[6].rows[0].rank, 10)
        }
      }
    })
  } catch (err) {
    console.error('Profile fetch error:', err)
    res.status(500).json({ error: 'Could not load profile' })
  }
})

module.exports = router;
