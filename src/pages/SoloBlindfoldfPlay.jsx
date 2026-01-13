// src/pages/SoloBlindfoldfPlay.jsx
import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSocket } from '../contexts/SocketContext'
import { useUser } from '../contexts/UserContext'

function getClientId() {
  let cid = localStorage.getItem('gtfClientId')
  if (!cid) {
    cid = crypto.randomUUID()
    localStorage.setItem('gtfClientId', cid)
  }
  return cid
}

const GRID_SECTIONS = 8 // 4 columns x 2 rows

export default function SoloBlindfoldfPlay() {
  const navigate = useNavigate()
  const { socket } = useSocket()
  const { user } = useUser()
  const initialParam = new URLSearchParams(useLocation().search).get('session')
  const [clientId] = useState(getClientId)
  const [sessionId, setSessionId] = useState(initialParam || null)

  const API = import.meta.env.VITE_API_URL

  const [timeLeft, setTimeLeft] = useState(180)
  const [imagePath, setImagePath] = useState(null)
  const [revealedSections, setRevealedSections] = useState([])
  const [guess, setGuess] = useState('')
  const [totalScore, setTotalScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [lastDelta, setLastDelta] = useState(null)
  const [feedback, setFeedback] = useState(null) // { type: 'correct' | 'wrong' | 'skip', answer?: string }
  const [flagIndex, setFlagIndex] = useState(1)
  const [totalFlags, setTotalFlags] = useState(0)
  const [guessHistory, setGuessHistory] = useState([]) // Track guesses for current flag
  const [imageLoaded, setImageLoaded] = useState(false) // Track if current image is loaded
  const inputRef = useRef(null)
  const hasStartedRef = useRef(false)
  const currentImageRef = useRef(null) // Track which image we're waiting to load

  // Start or join session - runs only once on mount
  useEffect(() => {
    if (!socket || !clientId || hasStartedRef.current) return
    hasStartedRef.current = true

    // If we have a session ID from URL, try to rejoin it
    if (initialParam) {
      const payload = { sessionId: initialParam, clientId }
      if (!user.guest) payload.userId = user.userId
      socket.emit('blindfold-join', payload)
    } else {
      // Start new session
      const payload = { clientId }
      if (!user.guest) payload.userId = user.userId
      socket.emit('blindfold-start', payload)
    }
  }, [socket, clientId, initialParam, user.guest, user.userId])

  // blindfold-started
  useEffect(() => {
    if (!socket) return
    const onStarted = ({ sessionId: sid }) => {
      setSessionId(sid)
      if (!initialParam) navigate(`/solo/blindfold?session=${sid}`, { replace: true })
    }
    socket.on('blindfold-started', onStarted)
    return () => socket.off('blindfold-started', onStarted)
  }, [socket, navigate, initialParam])

  // rehydrate (reconnection)
  useEffect(() => {
    if (!socket) return
    const onRehydrate = ({ timeLeft, score, streak, correctCount, revealedSections, guessHistory: serverGuessHistory }) => {
      setTimeLeft(timeLeft)
      if (typeof score === 'number') setTotalScore(score)
      if (typeof streak === 'number') setStreak(streak)
      if (Array.isArray(revealedSections)) setRevealedSections(revealedSections)
      if (Array.isArray(serverGuessHistory)) setGuessHistory(serverGuessHistory)
    }
    socket.on('blindfold-rehydrate', onRehydrate)
    return () => socket.off('blindfold-rehydrate', onRehydrate)
  }, [socket])

  // timer
  useEffect(() => {
    if (!socket) return
    const onTimer = ({ timeLeft }) => setTimeLeft(timeLeft)
    socket.on('blindfold-timer', onTimer)
    return () => socket.off('blindfold-timer', onTimer)
  }, [socket])

  // flag updates
  useEffect(() => {
    if (!socket) return
    const onFlag = ({ flagIndex, totalFlags, imagePath, revealedSections, guessHistory: serverGuessHistory }) => {
      // Hide flag until new image is loaded
      setImageLoaded(false)
      currentImageRef.current = imagePath
      setRevealedSections(revealedSections || []) // Reset sections FIRST
      setImagePath(imagePath)
      setFlagIndex(flagIndex)
      setTotalFlags(totalFlags)
      setGuess('')
      setFeedback(null)
      // Use server's guess history if provided, otherwise clear
      setGuessHistory(Array.isArray(serverGuessHistory) ? serverGuessHistory : [])
    }
    socket.on('blindfold-flag', onFlag)
    return () => socket.off('blindfold-flag', onFlag)
  }, [socket])

  // correct guess
  useEffect(() => {
    if (!socket) return
    const onCorrect = ({ points, totalScore, streak, answer, sectionsRevealed }) => {
      setTotalScore(totalScore)
      setStreak(streak)
      setLastDelta(`+${points}`)
      setFeedback({ type: 'correct', answer })
      setTimeout(() => {
        setLastDelta(null)
        setFeedback(null)
      }, 1500)
    }
    socket.on('blindfold-correct', onCorrect)
    return () => socket.off('blindfold-correct', onCorrect)
  }, [socket])

  // wrong guess (reveals section)
  useEffect(() => {
    if (!socket) return
    const onWrong = ({ revealedSections, sectionsRemaining }) => {
      setRevealedSections(revealedSections)
      setFeedback({ type: 'wrong' })
      setTimeout(() => setFeedback(null), 1000)
    }
    socket.on('blindfold-wrong', onWrong)
    return () => socket.off('blindfold-wrong', onWrong)
  }, [socket])

  // wrong after full reveal
  useEffect(() => {
    if (!socket) return
    const onWrongFinal = ({ answer, totalScore, streak }) => {
      setTotalScore(totalScore)
      setStreak(streak)
      setFeedback({ type: 'wrong-final', answer })
      setTimeout(() => setFeedback(null), 1500)
    }
    socket.on('blindfold-wrong-final', onWrongFinal)
    return () => socket.off('blindfold-wrong-final', onWrongFinal)
  }, [socket])

  // skip
  useEffect(() => {
    if (!socket) return
    const onSkipped = ({ penalty, totalScore, streak, answer }) => {
      setTotalScore(totalScore)
      setStreak(streak)
      setLastDelta(`-${penalty}`)
      setFeedback({ type: 'skip', answer })
      setTimeout(() => {
        setLastDelta(null)
        setFeedback(null)
      }, 1500)
    }
    socket.on('blindfold-skipped', onSkipped)
    return () => socket.off('blindfold-skipped', onSkipped)
  }, [socket])

  // game over
  useEffect(() => {
    if (!socket) return
    const onOver = data => navigate('/solo/blindfold-results', { state: data })
    socket.on('blindfold-game-over', onOver)
    return () => socket.off('blindfold-game-over', onOver)
  }, [socket, navigate])

  // error
  useEffect(() => {
    if (!socket) return
    const onError = msg => {
      console.error('Blindfold error:', msg)
      navigate('/home')
    }
    socket.on('blindfold-error', onError)
    return () => socket.off('blindfold-error', onError)
  }, [socket, navigate])

  // Re-register on play page load
  useEffect(() => {
    if (!socket || !user.username) return
    socket.emit('register', {
      userId: user.userId,
      username: user.username,
      guest: user.guest
    })
  }, [socket, user.userId, user.username, user.guest])

  // Focus input when flag loads
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [imagePath])

  const submitGuess = () => {
    if (!guess.trim() || !sessionId) return
    const trimmedGuess = guess.trim()
    setGuessHistory(prev => [...prev, trimmedGuess])
    socket.emit('blindfold-submit', { sessionId, guess: trimmedGuess })
    setGuess('')
  }

  const skipFlag = () => {
    if (!sessionId) return
    socket.emit('blindfold-skip', { sessionId })
  }

  // Handle image load - only show flag after image is fully loaded
  const handleImageLoad = (e) => {
    // Only mark as loaded if this is the current image we're waiting for
    const loadedSrc = e.target.src
    if (loadedSrc.includes(currentImageRef.current)) {
      setImageLoaded(true)
    }
  }

  // Calculate grid section position with slight overlap to prevent sub-pixel gaps
  const getSectionPosition = (index) => {
    const row = Math.floor(index / 4)
    const col = index % 4
    // Add 1px overlap on right and bottom edges to prevent gaps from browser rounding
    return {
      top: `${row * 50}%`,
      left: `${col * 25}%`,
      width: col < 3 ? 'calc(25% + 1px)' : '25%',
      height: row < 1 ? 'calc(50% + 1px)' : '50%',
      borderRight: col < 3 ? '1px solid rgba(255,255,255,0.1)' : 'none',
      borderBottom: row < 1 ? '1px solid rgba(255,255,255,0.1)' : 'none'
    }
  }

  if (!imagePath) {
    return (
      <div className="app-container" style={{ textAlign: 'center', color: '#fff' }}>
        Loading...
      </div>
    )
  }

  const sectionsRemaining = GRID_SECTIONS - revealedSections.length

  return (
    <div className="app-container">
      <div className="content-card play-card" style={{ position: 'relative' }}>

        {/* Feedback popups */}
        {feedback?.type === 'correct' && (
          <div className="alert correct-answer">Correct! It was {feedback.answer}</div>
        )}
        {feedback?.type === 'wrong' && (
          <div className="alert incorrect">Wrong! Section revealed</div>
        )}
        {feedback?.type === 'wrong-final' && (
          <div className="alert incorrect">Wrong! The answer was {feedback.answer}</div>
        )}
        {feedback?.type === 'skip' && (
          <div className="alert skip-answer">Skipped! It was {feedback.answer}</div>
        )}

        {/* Header info */}
        <h2 className="play-heading">Time Left: {timeLeft}s</h2>
        <div style={{ color: '#000', marginBottom: '0.5rem', textAlign: 'center' }}>
          <p style={{ margin: '0.25rem 0' }}>
            Score: {totalScore} {lastDelta && <span>({lastDelta})</span>}
          </p>
          <p style={{ margin: '0.25rem 0', fontSize: '0.9rem' }}>
            Streak: {streak} | Sections Hidden: {sectionsRemaining}/{GRID_SECTIONS}
          </p>
        </div>

        {/* Flag with grid overlay */}
        <div
          className="flag-wrapper blindfold-flag-container"
          onContextMenu={e => e.preventDefault()}
        >
          <img
            key={imagePath}
            src={`${API}${imagePath}`}
            alt="Flag"
            className="play-flag blindfold-flag"
            draggable="false"
            onDragStart={e => e.preventDefault()}
            onContextMenu={e => e.preventDefault()}
            onLoad={handleImageLoad}
            style={{ opacity: imageLoaded ? 1 : 0 }}
          />
          {/* Grid overlay - covers entire flag, always visible */}
          <div className="blindfold-grid-overlay">
            {Array.from({ length: GRID_SECTIONS }, (_, i) => (
              <div
                key={i}
                className={`blindfold-section ${revealedSections.includes(i) ? 'revealed' : ''}`}
                style={getSectionPosition(i)}
              />
            ))}
          </div>
        </div>

        {/* Scoring info */}
        <div className="blindfold-info-box">
          {sectionsRemaining === 8 && 'Blind guess: 1500 pts'}
          {sectionsRemaining === 7 && 'Current value: 800 pts'}
          {sectionsRemaining === 6 && 'Current value: 500 pts'}
          {sectionsRemaining === 5 && 'Current value: 350 pts'}
          {sectionsRemaining === 4 && 'Current value: 250 pts'}
          {sectionsRemaining === 3 && 'Current value: 175 pts'}
          {sectionsRemaining === 2 && 'Current value: 125 pts'}
          {sectionsRemaining === 1 && 'Current value: 75 pts'}
          {sectionsRemaining === 0 && 'Current value: 25 pts'}
          {streak > 0 && ` (x${Math.min(1 + 0.1 * streak, 2.0).toFixed(1)} streak)`}
        </div>

        {/* Guess history */}
        {guessHistory.length > 0 && (
          <div className="blindfold-guess-history">
            <p className="guess-history-label">Your guesses:</p>
            <div className="guess-history-list">
              {guessHistory.map((g, idx) => (
                <span key={idx} className="guess-history-item">{g}</span>
              ))}
            </div>
          </div>
        )}

        {/* Guess input */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <input
            ref={inputRef}
            type="text"
            value={guess}
            onChange={e => setGuess(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && submitGuess()}
            placeholder="Enter your guess"
            maxLength={60}
            className="guess-input"
          />
        </div>

        {/* Submit & Skip buttons */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1rem'
          }}
        >
          <button className="btn btn-back" onClick={skipFlag}>
            Skip (-150)
          </button>
          <button className="btn submit-btn" onClick={submitGuess}>
            Submit
          </button>
        </div>

      </div>
    </div>
  )
}
