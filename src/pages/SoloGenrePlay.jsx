// src/pages/SoloGenrePlay.jsx
// Generic component for all flag genre modes (countries, territories, etc.)
import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { useSocket } from '../contexts/SocketContext'
import { useUser } from '../contexts/UserContext'

function getClientId() {
  let cid = localStorage.getItem('gtfClientId')
  if (!cid) { cid = crypto.randomUUID(); localStorage.setItem('gtfClientId', cid) }
  return cid
}

// Genre display names
const GENRE_NAMES = {
  countries: 'Country Flags',
  territories: 'Territories & Dependencies',
  japan: 'Japanese Prefectures',
  'us-states': 'US State Flags',
  european: 'European Regional'
}

// Genre colors for badges
const GENRE_COLORS = {
  countries: '#4CAF50',
  territories: '#9c27b0',
  japan: '#e91e63',
  'us-states': '#1976d2',
  european: '#ffc107'
}

// Genre time limits in seconds
const GENRE_TIMES = {
  countries: 180,
  territories: 30,
  japan: 30,
  'us-states': 30,
  european: 45
}

export default function SoloGenrePlay() {
  const navigate = useNavigate()
  const { socket } = useSocket()
  const { user } = useUser()
  const { genre } = useParams() // Get genre from URL params
  const initialParam = new URLSearchParams(useLocation().search).get('session')
  const [clientId] = useState(getClientId)
  const [sessionId, setSessionId] = useState(initialParam || null)

  const API = import.meta.env.VITE_API_URL

  const [timeLeft, setTimeLeft] = useState(() => GENRE_TIMES[genre] || 180)
  const [flag, setFlag] = useState(null)
  const [guess, setGuess] = useState('')
  const [wrong, setWrong] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [totalScore, setTotalScore] = useState(0)
  const [lastDelta, setLastDelta] = useState(null)
  const [hintMask, setHintMask] = useState('')
  const [hintsUsed, setHintsUsed] = useState(0)
  const [skipAnswer, setSkipAnswer] = useState(null)
  const inputRef = useRef(null)

  const genreName = GENRE_NAMES[genre] || genre

  // Start or join
  useEffect(() => {
    if (!socket || !clientId || !genre) return
    if (sessionId) {
      const payload = { sessionId, clientId, genre }
      if (!user.guest) payload.userId = user.userId
      socket.emit('join-genre', payload)
    } else {
      const payload = { clientId, genre }
      if (!user.guest) payload.userId = user.userId
      socket.emit('genre-start', payload)
    }
  }, [socket, clientId, sessionId, genre])

  // genre-started
  useEffect(() => {
    if (!socket) return
    const onStarted = ({ sessionId: sid, genre: g }) => {
      if (g !== genre) return
      setSessionId(sid)
      if (!initialParam) navigate(`/solo/${genre}?session=${sid}`, { replace: true })
    }
    socket.on('genre-started', onStarted)
    return () => socket.off('genre-started', onStarted)
  }, [socket, navigate, initialParam, genre])

  // rehydrate
  useEffect(() => {
    if (!socket) return
    const onRehydrate = ({ timeLeft, score, genre: g }) => {
      if (g && g !== genre) return
      setTimeLeft(timeLeft)
      if (typeof score === 'number') setTotalScore(score)
    }
    socket.on('genre-rehydrate', onRehydrate)
    return () => socket.off('genre-rehydrate', onRehydrate)
  }, [socket, genre])

  // timer
  useEffect(() => {
    if (!socket) return
    const onTimer = ({ timeLeft }) => setTimeLeft(timeLeft)
    socket.on('genre-timer', onTimer)
    return () => socket.off('genre-timer', onTimer)
  }, [socket])

  // flag updates
  useEffect(() => {
    if (!socket) return
    const onFlag = ({ flag, genre: g }) => {
      if (g && g !== genre) return
      setFlag(flag)
      setGuess('')
      // reset hint UI for the new flag
      const name = flag.code.replace(/-/g, ' ')
      const mask = name.split('').map(c => /[A-Za-z]/.test(c) ? '_' : c).join('')
      setHintMask(mask)
      setHintsUsed(0)
    }
    socket.on('genre-flag', onFlag)
    return () => socket.off('genre-flag', onFlag)
  }, [socket, genre])

  // feedback & score
  useEffect(() => {
    if (!socket) return

    const onWrong = () => {
      setWrong(true)
      setTimeout(() => setWrong(false), 2000)
    }

    const onCorrect = ({ points, totalScore }) => {
      setCorrect(true)
      setLastDelta(`+${points.toFixed(2)}`)
      setTotalScore(totalScore)
      setTimeout(() => { setCorrect(false); setLastDelta(null) }, 2000)
    }

    const onSkipped = ({ penalty, totalScore, answer }) => {
      setLastDelta(`-${penalty.toFixed(2)}`)
      setTotalScore(totalScore)
      setSkipAnswer(answer)
      setTimeout(() => setSkipAnswer(null), 2000)
    }

    // hint responses
    const onHint = ({ mask, used, penalty, totalScore: newScore }) => {
      setHintMask(mask)
      setHintsUsed(used)

      if (typeof penalty === 'number') {
        setLastDelta(`-${penalty}`)
        setTimeout(() => setLastDelta(null), 1500)
      }

      if (typeof newScore === 'number') {
        setTotalScore(newScore)
      }
    }
    const onHintErr = msg => alert(msg)

    socket.on('genre-hint', onHint)
    socket.on('genre-hint-error', onHintErr)
    socket.on('genre-wrong', onWrong)
    socket.on('genre-correct', onCorrect)
    socket.on('genre-skipped', onSkipped)
    return () => {
      socket.off('genre-wrong', onWrong)
      socket.off('genre-correct', onCorrect)
      socket.off('genre-skipped', onSkipped)
      socket.off('genre-hint', onHint)
      socket.off('genre-hint-error', onHintErr)
    }
  }, [socket])

  // game over
  useEffect(() => {
    if (!socket) return
    const onOver = data => {
      if (data.genre && data.genre !== genre) return
      navigate(`/solo/${genre}/results`, { state: { ...data, genre } })
    }
    socket.on('genre-game-over', onOver)
    return () => socket.off('genre-game-over', onOver)
  }, [socket, navigate, genre])

  // error
  useEffect(() => {
    if (!socket) return
    const onError = msg => {
      console.error('Genre error:', msg)
      navigate('/home')
    }
    socket.on('genre-error', onError)
    return () => socket.off('genre-error', onError)
  }, [socket, navigate])

  // re-register on play page load
  useEffect(() => {
    if (!socket || !user.username) return
    socket.emit('register', {
      userId: user.userId,
      username: user.username,
      guest: user.guest
    })
  }, [socket, user.userId, user.username, user.guest])

  // focus input when flag loads
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [flag])

  const submitGuess = () => {
    if (!guess.trim() || !sessionId) return
    socket.emit('genre-submit', { sessionId, guess })
  }

  const skipFlag = () => {
    if (!sessionId) return
    socket.emit('genre-skip', { sessionId })
  }

  if (!flag) {
    return (
      <div className="app-container" style={{ textAlign: 'center', color: '#fff' }}>
        Loading {genreName}...
      </div>
    )
  }

  return (
    <div className="app-container">
      <div className="content-card play-card" style={{ position: 'relative' }}>

        {/* Genre badge */}
        <div style={{
          position: 'absolute',
          top: '0.5rem',
          left: '0.5rem',
          background: GENRE_COLORS[genre] || '#4CAF50',
          color: genre === 'european' ? '#333' : '#fff',
          padding: '0.25rem 0.5rem',
          borderRadius: '0.25rem',
          fontSize: '0.75rem',
          fontWeight: 'bold'
        }}>
          {genreName}
        </div>

        {/* Popups */}
        {wrong && <div className="alert incorrect">You got it wrong!</div>}
        {correct && <div className="alert correct-answer">You got it right!</div>}
        {skipAnswer && <div className="alert skip-answer">The correct answer was: {skipAnswer}</div>}

        {/* Timer & score */}
        <h2 className="play-heading">Time Left: {timeLeft}s</h2>
        <p style={{ color: '#000', marginBottom: '0.75rem' }}>
          Score: {totalScore.toFixed(2)} {lastDelta && <span>({lastDelta})</span>}
        </p>

        {/* Flag */}
        <div className="flag-wrapper">
          <img
            src={`${API}${flag.imagePath}`}
            alt="Flag"
            className="play-flag"
          />
        </div>

        {/* Use Hint button */}
        <button
          className="btn hint-btn"
          disabled={hintsUsed >= 3}
          onClick={() => socket.emit('genre-use-hint', { sessionId, clientId })}
          style={{ margin: '1rem auto', display: 'block' }}
        >
          Use Hint ({hintsUsed}/3)
        </button>

        {/* Hint mask */}
        <div className="hints-list" style={{ marginBottom: '1rem' }}>
          <p
            className="hint-text"
            style={{
              fontFamily: 'monospace',
              letterSpacing: '0.25em',
              background: 'rgba(0,0,0,0.05)',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              margin: '0 auto'
            }}
          >
            {hintMask}
          </p>
        </div>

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
            Skip
          </button>
          <button className="btn submit-btn" onClick={submitGuess}>
            Submit
          </button>
        </div>

      </div>
    </div>
  )
}
