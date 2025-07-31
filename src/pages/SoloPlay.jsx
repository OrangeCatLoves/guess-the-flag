// src/pages/SoloPlay.jsx
import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSocket } from '../contexts/SocketContext'
import { useUser } from '../contexts/UserContext'

function getClientId() {
  let cid = localStorage.getItem('gtfClientId')
  if (!cid) { cid = crypto.randomUUID(); localStorage.setItem('gtfClientId', cid) }
  return cid
}

export default function SoloPlay() {
  const navigate = useNavigate()
  const { socket } = useSocket()
  const { user } = useUser()
  const initialParam = new URLSearchParams(useLocation().search).get('session')
  const [clientId]   = useState(getClientId)
  const [sessionId, setSessionId] = useState(initialParam || null)

  const API = import.meta.env.VITE_API_URL

  const [timeLeft,   setTimeLeft]   = useState(180)
  const [flag,       setFlag]       = useState(null)
  const [guess,      setGuess]      = useState('')
  const [wrong,      setWrong]      = useState(false)
  const [correct,    setCorrect]    = useState(false)
  const [totalScore, setTotalScore] = useState(0)
  const [lastDelta,  setLastDelta]  = useState(null)
  const [hintMask,   setHintMask]   = useState('')
  const [hintsUsed,  setHintsUsed]  = useState(0)
  const [skipAnswer, setSkipAnswer] = useState(null)
  const inputRef = useRef(null)

  // Start or join
  useEffect(() => {
    if (!socket || !clientId) return
    if (sessionId) {
      const payload = { sessionId, clientId }
      if (!user.guest) payload.userId = user.userId
      socket.emit('join-solo', payload)
    } else {
      const payload = { clientId }
      if (!user.guest) payload.userId = user.userId
      socket.emit('solo-start', payload)
    }
  }, [socket, clientId, sessionId])

  // solo-started
  useEffect(() => {
    if (!socket) return
    const onStarted = ({ sessionId: sid }) => {
      setSessionId(sid)
      if (!initialParam) navigate(`/solo?session=${sid}`, { replace: true })
    }
    socket.on('solo-started', onStarted)
    return () => socket.off('solo-started', onStarted)
  }, [socket, navigate, initialParam])

  // rehydrate
  useEffect(() => {
    if (!socket) return
    const onRehydrate = ({ timeLeft, score }) => {
      setTimeLeft(timeLeft)
      if (typeof score === 'number') setTotalScore(score)
    }
    socket.on('solo-rehydrate', onRehydrate)
    return () => socket.off('solo-rehydrate', onRehydrate)
  }, [socket])

  // timer
  useEffect(() => {
    if (!socket) return
    const onTimer = ({ timeLeft }) => setTimeLeft(timeLeft)
    socket.on('solo-timer', onTimer)
    return () => socket.off('solo-timer', onTimer)
  }, [socket])

  // flag updates
  useEffect(() => {
    if (!socket) return
    const onFlag = ({ flag }) => {
      setFlag(flag)
      setGuess('')
      // reset hint UI for the new flag
      const name = flag.code.replace(/-/g,' ')
      const mask = name.split('').map(c=> /[A-Za-z]/.test(c)? '_' : c).join('')
      setHintMask(mask)
      setHintsUsed(0)
    }
    socket.on('solo-flag', onFlag)
    return () => socket.off('solo-flag', onFlag)
  }, [socket])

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

      // only show a deduction if penalty is a real number
      if (typeof penalty === 'number') {
        setLastDelta(`-${penalty}`)
        setTimeout(() => setLastDelta(null), 1500)
      }

      // only update the score if the server actually sent one
      if (typeof newScore === 'number') {
        setTotalScore(newScore)
      }
    }
    const onHintErr = msg => alert(msg)

    socket.on('solo-hint',       onHint)
    socket.on('solo-hint-error', onHintErr)
    socket.on('solo-wrong',   onWrong)
    socket.on('solo-correct', onCorrect)
    socket.on('solo-skipped', onSkipped)
    return () => {
      socket.off('solo-wrong',   onWrong)
      socket.off('solo-correct', onCorrect)
      socket.off('solo-skipped', onSkipped)
      socket.off('solo-hint',       onHint)
      socket.off('solo-hint-error', onHintErr)
    }
  }, [socket])

  // game over
  useEffect(() => {
    if (!socket) return
    const onOver = data => navigate('/solo-results', { state: data })
    socket.on('solo-game-over', onOver)
    return () => socket.off('solo-game-over', onOver)
  }, [socket, navigate])

  // re-register on play page load so server knows who this socket is
  useEffect(() => {
    if (!socket || !user.username) return
    socket.emit('register', {
      userId:   user.userId,
      username: user.username,
      guest:    user.guest
    })
  }, [socket, user.userId, user.username, user.guest])

  // whenever the flag (i.e. new question) loads, focus the input
   useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
   }, [flag])

  const submitGuess = () => {
    if (!guess.trim() || !sessionId) return
    socket.emit('solo-submit', { sessionId, guess })
  }

  const skipFlag = () => {
    if (!sessionId) return
    socket.emit('solo-skip', { sessionId })
  }

  if (!flag) {
    return (
      <div className="app-container" style={{ textAlign:'center', color:'#fff' }}>
        Loading…
      </div>
    )
  }

  return (
    <div className="app-container">
      <div className="content-card play-card" style={{ position: 'relative' }}>

        {/* Popups */}
        {wrong && <div className="alert incorrect">You got it wrong!</div>}
        {correct && <div className="alert correct-answer">You got it right!</div>}
        {skipAnswer && <div className="alert skip-answer">⏭️ The correct answer was: {skipAnswer}</div>}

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

        {/* 1) Use Hint button */}
        <button
          className="btn hint-btn"
          disabled={hintsUsed >= 3}
          onClick={() => socket.emit('solo-use-hint', { sessionId, clientId })}
          style={{ margin: '1rem auto', display: 'block' }}
        >
          Use Hint ({hintsUsed}/3)
        </button>

        {/* 2) Hint mask */}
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

        {/* 3) Guess input */}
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

        {/* 4) Submit & Skip side-by-side */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1rem'
          }}
        >
          <button className="btn submit-btn" onClick={submitGuess}>
            Submit
          </button>
          <button className="btn btn-back" onClick={skipFlag}>
            Skip
          </button>
        </div>

      </div>
    </div>
  )
}
