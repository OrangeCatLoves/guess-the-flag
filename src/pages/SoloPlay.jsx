// src/pages/SoloPlay.jsx
import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useSocket } from '../contexts/SocketContext'

function getClientId() {
  let cid = localStorage.getItem('gtfClientId')
  if (!cid) { cid = crypto.randomUUID(); localStorage.setItem('gtfClientId', cid) }
  return cid
}

export default function SoloPlay() {
  const navigate = useNavigate()
  const { socket } = useSocket()
  const initialParam = new URLSearchParams(useLocation().search).get('session')
  const [clientId]   = useState(getClientId)
  const [sessionId, setSessionId] = useState(initialParam || null)

  const API = import.meta.env.VITE_API_URL

  const [timeLeft, setTimeLeft] = useState(180)
  const [flag, setFlag]         = useState(null)
  const [guess, setGuess]       = useState('')
  const [wrong, setWrong]       = useState(false)
  const [correct, setCorrect]   = useState(false)

  // start or join
  useEffect(() => {
    if (!socket || !clientId) return
    if (sessionId) {
      socket.emit('join-solo', { sessionId, clientId })
    } else {
      socket.emit('solo-start', { clientId })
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
    const onRehydrate = ({ timeLeft }) => setTimeLeft(timeLeft)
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

  // feedback
  useEffect(() => {
    if (!socket) return
    const onWrong = () => { setWrong(true); setTimeout(()=>setWrong(false), 2000) }
    const onCorrect = () => { setCorrect(true); setTimeout(()=>setCorrect(false), 2000) }
    socket.on('solo-wrong', onWrong)
    socket.on('solo-correct', onCorrect)
    return () => {
      socket.off('solo-wrong', onWrong)
      socket.off('solo-correct', onCorrect)
    }
  }, [socket])

  // game over
  useEffect(() => {
    if (!socket) return
    const onOver = data => navigate('/solo-results', { state: data })
    socket.on('solo-game-over', onOver)
    return () => socket.off('solo-game-over', onOver)
  }, [socket, navigate])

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
        {wrong && (
          <div className="alert incorrect">
            You got it wrong!
          </div>
        )}
        {correct && (
          <div className="alert correct-answer">
            You got it right!
          </div>
        )}

        <h2 className="play-heading">Time Left: {timeLeft}s</h2>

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
          <button className="btn submit-btn" onClick={submitGuess}>
            Submit
          </button>
          <button className="btn hint-btn" onClick={skipFlag}>
            Skip
          </button>
        </div>
      </div>
    </div>
  )
}
