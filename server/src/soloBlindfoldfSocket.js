/**
 * Solo Blindfold Mode Socket Handlers
 *
 * Game mechanics:
 * - Flag divided into 8 sections (4x2 grid)
 * - Player starts with completely hidden flag and makes blind guess
 * - Wrong guess reveals 1 random section
 * - Correct guess awards points based on sections revealed
 * - 180 second time limit
 * - Streak system with multiplier (1.0 to 2.0)
 */

const { v4: uuidv4 } = require('uuid')
const db = require('./db')
const { invalidateAll } = require('./cache')
const { flags } = require('./game')

// Scoring based on sections revealed (0-8)
// Index 0 = blind guess (0 sections), Index 8 = full flag visible
const BLINDFOLD_SCORES = [1500, 800, 500, 350, 250, 175, 125, 75, 25]
const SKIP_PENALTY = 150
const GAME_DURATION = 180 // seconds
const GRID_SECTIONS = 8 // 4x2 grid

// In-memory session storage
const blindfoldSessions = new Map() // sessionId → session state
const clientToSession = new Map()   // clientId → sessionId

/**
 * Fisher-Yates shuffle for randomizing flag order
 */
function shuffleArray(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Get random unrevealed section index
 */
function getRandomUnrevealedSection(revealedSections) {
  const unrevealed = []
  for (let i = 0; i < GRID_SECTIONS; i++) {
    if (!revealedSections.includes(i)) {
      unrevealed.push(i)
    }
  }
  if (unrevealed.length === 0) return null
  return unrevealed[Math.floor(Math.random() * unrevealed.length)]
}

/**
 * Calculate streak multiplier (1.0 to 2.0)
 */
function getStreakMultiplier(streak) {
  return Math.min(1 + 0.1 * streak, 2.0)
}

/**
 * Register blindfold mode socket handlers
 */
function registerBlindfoldfHandlers(io) {
  io.on('connection', socket => {

    /**
     * Start new blindfold session
     * Uses verified user data from JWT middleware (socket.data.user)
     */
    socket.on('blindfold-start', ({ clientId }) => {
      // Get verified user data from socket (set by JWT middleware)
      const verifiedUser = socket.data.user || {}
      const userId = verifiedUser.userId || null

      // Check if client already has an active session
      const existingSessionId = clientToSession.get(clientId)
      if (existingSessionId) {
        const existingSession = blindfoldSessions.get(existingSessionId)
        if (existingSession && existingSession.timeLeft > 0) {
          // Return existing session instead of creating new one
          console.log(`[BLINDFOLD] Client ${clientId} already has session ${existingSessionId}, returning it`)
          existingSession.socket = socket // Update socket reference
          socket.emit('blindfold-started', { sessionId: existingSessionId })
          sendCurrentFlag(socket, existingSession)
          return
        }
        // Clean up stale session
        if (existingSession && existingSession.timerInterval) {
          clearInterval(existingSession.timerInterval)
        }
        blindfoldSessions.delete(existingSessionId)
      }

      // Create new session
      const sessionId = uuidv4()
      const shuffledFlags = shuffleArray(flags)

      const session = {
        sessionId,
        clientId,
        userId, // From verified JWT, not client-provided
        flags: shuffledFlags,
        currentFlagIndex: 0,
        revealedSections: [], // Which of the 8 sections are revealed for current flag
        guessHistory: [], // Track wrong guesses for current flag
        score: 0,
        streak: 0,
        correctCount: 0,
        skippedCount: 0,
        wrongAfterFullCount: 0,
        timeLeft: GAME_DURATION,
        startedAt: Date.now(),
        timerInterval: null,
        socket: socket // Store socket reference for timer
      }

      blindfoldSessions.set(sessionId, session)
      clientToSession.set(clientId, sessionId)

      // Start timer - uses session.socket so it can be updated on reconnect
      session.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - session.startedAt) / 1000)
        session.timeLeft = Math.max(GAME_DURATION - elapsed, 0)

        if (session.socket) {
          session.socket.emit('blindfold-timer', { timeLeft: session.timeLeft })
        }

        if (session.timeLeft <= 0) {
          clearInterval(session.timerInterval)
          if (session.socket) {
            endGame(session.socket, session)
          }
        }
      }, 1000)

      // Send session info and first flag
      socket.emit('blindfold-started', { sessionId })
      sendCurrentFlag(socket, session)
    })

    /**
     * Rejoin existing session
     */
    socket.on('blindfold-join', ({ sessionId, clientId }) => {
      const session = blindfoldSessions.get(sessionId)
      if (!session || session.clientId !== clientId) {
        socket.emit('blindfold-error', 'Session not found')
        return
      }

      // Update socket reference for timer
      session.socket = socket

      // Rehydrate state
      socket.emit('blindfold-rehydrate', {
        timeLeft: session.timeLeft,
        score: session.score,
        streak: session.streak,
        correctCount: session.correctCount,
        revealedSections: session.revealedSections,
        guessHistory: session.guessHistory
      })
      sendCurrentFlag(socket, session)
    })

    /**
     * Submit guess for current flag
     */
    socket.on('blindfold-submit', ({ sessionId, guess }) => {
      const session = blindfoldSessions.get(sessionId)
      if (!session) return

      const currentFlag = session.flags[session.currentFlagIndex]
      if (!currentFlag) return

      // Validate guess against accepted answers
      const normalized = guess.trim().toLowerCase()
      const isCorrect = Array.isArray(currentFlag.answers) &&
        currentFlag.answers.some(a => a.toLowerCase() === normalized)

      if (isCorrect) {
        // Calculate points based on sections revealed
        const sectionsRevealed = session.revealedSections.length
        const basePoints = BLINDFOLD_SCORES[sectionsRevealed] || 0
        const multiplier = getStreakMultiplier(session.streak)
        const points = Math.round(basePoints * multiplier)

        session.score += points
        session.streak += 1
        session.correctCount += 1

        console.log(`[BLINDFOLD] Correct! Sections=${sectionsRevealed}, Base=${basePoints}, Mult=${multiplier.toFixed(2)}, Points=${points}, Total=${session.score}`)

        socket.emit('blindfold-correct', {
          points,
          totalScore: session.score,
          streak: session.streak,
          answer: currentFlag.answers[0],
          sectionsRevealed
        })

        // Move to next flag
        moveToNextFlag(socket, session)

      } else {
        // Wrong guess - add to history
        session.guessHistory.push(guess.trim())

        if (session.revealedSections.length >= GRID_SECTIONS) {
          // All sections revealed and still wrong - no points, reset streak
          session.streak = 0
          session.wrongAfterFullCount += 1

          console.log(`[BLINDFOLD] Wrong after full reveal. Streak reset. Moving to next flag.`)

          socket.emit('blindfold-wrong-final', {
            answer: currentFlag.answers[0],
            totalScore: session.score,
            streak: 0
          })

          moveToNextFlag(socket, session)

        } else {
          // Reveal next section
          const nextSection = getRandomUnrevealedSection(session.revealedSections)
          if (nextSection !== null) {
            session.revealedSections.push(nextSection)
          }

          console.log(`[BLINDFOLD] Wrong guess. Revealed section ${nextSection}. Total revealed: ${session.revealedSections.length}/${GRID_SECTIONS}`)

          socket.emit('blindfold-wrong', {
            revealedSections: session.revealedSections,
            sectionsRemaining: GRID_SECTIONS - session.revealedSections.length
          })
        }
      }
    })

    /**
     * Skip current flag
     */
    socket.on('blindfold-skip', ({ sessionId }) => {
      const session = blindfoldSessions.get(sessionId)
      if (!session) return

      const currentFlag = session.flags[session.currentFlagIndex]

      // Apply skip penalty (floor at 0)
      session.score = Math.max(0, session.score - SKIP_PENALTY)
      session.streak = 0
      session.skippedCount += 1

      console.log(`[BLINDFOLD] Skipped. Penalty=${SKIP_PENALTY}, Total=${session.score}`)

      socket.emit('blindfold-skipped', {
        penalty: SKIP_PENALTY,
        totalScore: session.score,
        streak: 0,
        answer: currentFlag?.answers?.[0] || 'Unknown'
      })

      moveToNextFlag(socket, session)
    })

    /**
     * Handle disconnect - clear socket reference but keep session for reconnection
     */
    socket.on('disconnect', () => {
      // Find session for this socket and clear socket reference
      // Session persists for reconnection - cleanup happens on game over or timeout
      for (const [, session] of blindfoldSessions) {
        if (session.socket === socket) {
          session.socket = null
          console.log(`[BLINDFOLD] Socket disconnected for session ${session.sessionId}`)
          break
        }
      }
    })
  })

  /**
   * Send current flag data to client
   */
  function sendCurrentFlag(socket, session) {
    const flag = session.flags[session.currentFlagIndex]
    if (!flag) {
      endGame(socket, session)
      return
    }

    socket.emit('blindfold-flag', {
      flagIndex: session.currentFlagIndex + 1,
      totalFlags: session.flags.length,
      imagePath: flag.imagePath,
      revealedSections: session.revealedSections,
      guessHistory: session.guessHistory
    })
  }

  /**
   * Move to next flag
   */
  function moveToNextFlag(socket, session) {
    session.currentFlagIndex += 1
    session.revealedSections = [] // Reset revealed sections for new flag
    session.guessHistory = [] // Clear guess history for new flag

    // Check if we've gone through all flags (loop back)
    if (session.currentFlagIndex >= session.flags.length) {
      session.currentFlagIndex = 0
      session.flags = shuffleArray(flags) // Reshuffle for variety
    }

    sendCurrentFlag(socket, session)
  }

  /**
   * End game and save results
   */
  async function endGame(socket, session) {
    if (session.timerInterval) {
      clearInterval(session.timerInterval)
      session.timerInterval = null
    }

    const results = {
      score: session.score,
      correctCount: session.correctCount,
      skippedCount: session.skippedCount,
      wrongAfterFullCount: session.wrongAfterFullCount,
      highestStreak: session.streak // Note: this is final streak, not highest
    }

    console.log(`[BLINDFOLD] Game over. Score=${results.score}, Correct=${results.correctCount}, Skipped=${results.skippedCount}`)

    // Save to database if registered user
    if (session.userId) {
      try {
        const uid = parseInt(session.userId, 10)
        if (Number.isInteger(uid)) {
          await db.query(
            `UPDATE users
             SET best_blindfold_score = GREATEST(best_blindfold_score, $1),
                 last_best_blindfold_score = $1
             WHERE id = $2`,
            [session.score, uid]
          )
          invalidateAll() // scores changed: drop cached leaderboards and profiles
          console.log(`[BLINDFOLD] Saved score for user ${uid}`)
        }
      } catch (err) {
        console.error('[BLINDFOLD] Failed to save score:', err.message)
      }
    }

    socket.emit('blindfold-game-over', results)

    // Cleanup
    clientToSession.delete(session.clientId)
    blindfoldSessions.delete(session.sessionId)
  }
}

module.exports = { registerBlindfoldfHandlers }
