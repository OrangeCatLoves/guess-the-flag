// src/pages/SoloPlay.jsx
import React, { useEffect, useState } from 'react'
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

    const onSkipped = ({ penalty, totalScore }) => {
      setLastDelta(`-${penalty.toFixed(2)}`)
      setTotalScore(totalScore)
      // optional toast for skip
    }

    socket.on('solo-wrong',   onWrong)
    socket.on('solo-correct', onCorrect)
    socket.on('solo-skipped', onSkipped)
    return () => {
      socket.off('solo-wrong',   onWrong)
      socket.off('solo-correct', onCorrect)
      socket.off('solo-skipped', onSkipped)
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
      <div className="content-card play-card" style={{ position:'relative' }}>

        {/* Popups */}
        {wrong &&  <div className="alert incorrect">You got it wrong!</div>}
        {correct && <div className="alert correct-answer">You got it right!</div>}

        <h2 className="play-heading">Time Left: {timeLeft}s</h2>
        <p style={{ color:'#000', marginBottom:'0.75rem' }}>
          Score: {totalScore.toFixed(2)} {lastDelta && <span>({lastDelta})</span>}
        </p>

        <div className="flag-wrapper">
          <img
            src={`${API}${flag.imagePath}`}
            alt="Flag"
            className="play-flag"
          />
        </div>

        <div className="play-input-group">
          <input
            type="text"
            value={guess}
            onChange={e => setGuess(e.target.value)}
            placeholder="Enter your guess"
            maxLength={60}
            className="guess-input"
          />
          <button className="btn submit-btn" onClick={submitGuess}>Submit</button>
          <button className="btn hint-btn"   onClick={skipFlag}>Skip</button>
        </div>
      </div>
    </div>
  )
}
