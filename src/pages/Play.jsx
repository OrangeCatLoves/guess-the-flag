import React, { useState, useEffect }   from 'react'
import { useNavigate, useLocation }     from 'react-router-dom'
import axios                            from 'axios'
import { useSocket }                    from '../contexts/SocketContext'
import { useUser }                      from '../contexts/UserContext'
// generate a stable client ID
function getClientId() {
  let cid = localStorage.getItem('gtfClientId')
  if (!cid) {
    cid = crypto.randomUUID()
    localStorage.setItem('gtfClientId', cid)
  }
  return cid
}

export default function Play() {
  const navigate      = useNavigate()
  const sessionId     = new URLSearchParams(useLocation().search).get('session')
  const API           = import.meta.env.VITE_API_URL
  const ROUND_DURATION = 25 // seconds
  const { user }      = useUser()
  const { socket }    = useSocket()
  const [clientId]    = useState(getClientId)

  // component state
  const [session,    setSession]     = useState(null)
  const [round,      setRound]       = useState(1)
  const [timeLeft,   setTimeLeft]    = useState(ROUND_DURATION)
  const [usedHints,  setUsedHints]   = useState([])
  const [guess,      setGuess]       = useState('')
  const [totalScore, setTotalScore]  = useState(0)
  const [submitted,  setSubmitted]   = useState(false)
  const [rehydrated, setRehydrated]  = useState(false)
  const [wrongGuess, setWrongGuess] = useState(false);
  const [oppNotified, setOppNotified] = useState(false);
  const [correctGuess, setCorrectGuess] = useState(false);
  const [oppLeft, setOppLeft] = useState(false)

  // fetch session & initial timer
  useEffect(() => {
    if (!sessionId) return navigate('/')
    axios.get(`${API}/api/session/${sessionId}`)
      .then(({ data }) => {
        setSession(data)
        const startMs    = new Date(data.startedAt).getTime()
        const elapsedSec = Math.floor((Date.now() - startMs)/1000)
        const idx        = Math.min(Math.floor(elapsedSec / ROUND_DURATION), 4)
        const secInto    = elapsedSec % ROUND_DURATION
        setRound(idx + 1)
        setTimeLeft(Math.max(ROUND_DURATION - secInto, 0))
      })
      .catch(() => {
        alert('Failed to load session')
        navigate('/')
      })
  }, [sessionId, navigate])

  // reset per‑round UI
  useEffect(() => {
    setUsedHints([])
    setGuess('')
    setSubmitted(false)
    setRehydrated(false)
  }, [round])

  // re‑join & rehydrate hints, score & submit‑status
  useEffect(() => {
    if (socket && session && !rehydrated) {
      socket.emit('join-session', { sessionId, clientId })
      setRehydrated(true)
    }
  }, [socket, session, sessionId, clientId, rehydrated])

  // listen for timer ticks
  useEffect(() => {
    if (!socket) return
    const onTimer = ({ round: r, timeLeft: t }) => {
      setRound(r)
      setTimeLeft(t)
    }
    socket.on('timer', onTimer)
    return () => { socket.off('timer', onTimer) }
  }, [socket])

  // rehydrate state (score & submittedRounds)
  useEffect(() => {
    if (!socket) return
    const onRehydrate = ({ totalScore: ts, submittedRounds }) => {
      setTotalScore(ts)
      if (submittedRounds.includes(round)) {
        setSubmitted(true)
      }
    }
    socket.on('rehydrate-state', onRehydrate)
    return () => { socket.off('rehydrate-state', onRehydrate) }
  }, [socket, round])

  // request a hint
  const handleUseHint = () => {
    if (submitted || usedHints.length >= 3) return
    socket.emit('use-hint', { sessionId, round, clientId })
  }

  // receive hint(s)
  useEffect(() => {
    if (!socket) return
    const onHint = ({ hint, error }) => {
      if (error) alert(error)
      else      setUsedHints(h => [...h, hint])
    }
    socket.on('hint-selected', onHint)
    return () => { socket.off('hint-selected', onHint) }
  }, [socket])

  // listen for incorrect-guess
  useEffect(() => {
    if (!socket) return;
    const onIncorrect = () => {
      setWrongGuess(true);
      setTimeout(() => setWrongGuess(false), 2000);
    };
    socket.on('incorrect-guess', onIncorrect);
    return () => { socket.off('incorrect-guess', onIncorrect); };
  }, [socket]);

  // listen for opponent-correct notification
  useEffect(() => {
    if (!socket) return;
    const onOppCorrect = () => {
      setOppNotified(true);
      setTimeout(() => setOppNotified(false), 2000);
    };
    socket.on('opponent-correct', onOppCorrect);
    return () => { socket.off('opponent-correct', onOppCorrect); };
  }, [socket]);

  // handle score updates & mark correct submission
  useEffect(() => {
    if (!socket) return;
    const onScore = ({ socketId, totalScore }) => {
      if (socketId === socket.id) {
        setTotalScore(totalScore);
        setSubmitted(true);
        // show green correct popup
        setCorrectGuess(true);
        setTimeout(() => setCorrectGuess(false), 2000);
      }
    };
    const onOver  = data => navigate('/results', { state:data });
    socket.on('score-update', onScore);
    socket.on('game-over',    onOver);
    return () => {
      socket.off('score-update', onScore);
      socket.off('game-over',    onOver);
    };
  }, [socket, navigate]);

  // listen for opponent-left
  useEffect(() => {
    if (!socket) return
    const onLeft = () => {
      setOppLeft(true)
      setTimeout(() => navigate('/home'), 2000)
    }
    socket.on('opponent-left', onLeft)
    return () => { socket.off('opponent-left', onLeft) }
  }, [socket, navigate])

  // submit guess (now includes round)
  const handleSubmit = () => {
    if (!guess.trim()) return alert('Please enter a guess!');
    socket.emit('submit-guess', {
      sessionId, round, guess,
      hintsUsed: usedHints.length,
      timeLeft, clientId
    });
  }

  // listen for score updates & game over
  useEffect(() => {
    if (!socket) return
    const onScore = ({ socketId, totalScore }) => {
      if (socketId === socket.id) setTotalScore(totalScore)
    }
    const onOver  = data => navigate('/results', { state: data })
    socket.on('score-update', onScore)
    socket.on('game-over',    onOver)
    return () => {
      socket.off('score-update', onScore)
      socket.off('game-over',    onOver)
    }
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

  if (!session || !session.flags || !session.flags[round - 1]) {
    return <div style={{ textAlign:'center', color:'#fff' }}>Loading game…</div>
  }

  const flag = session.flags[round - 1]

  return (
    <div className="app-container">
      <div className="content-card play-card" style={{ position: 'relative' }}>

        {/* incorrect guess alert */}
        {wrongGuess && (
          <div className="alert incorrect">
            Incorrect Guess. Try Again!
          </div>
        )}

        {/* opponent correct alert */}
        {oppNotified && (
          <div className="alert opponent-correct">
            Oh No! Your opponent guessed correctly!
          </div>
        )}

        {/* Correct guess (green) */}
        {correctGuess && 
        <div className="alert correct-answer">Correct! Well done!</div>}

        {oppLeft && <div className="alert opponent-left">Your opponent has left the duel. Returning to home.</div>}
        
        <h2 className="play-heading">Flag #{round}</h2>

        <div className="flag-wrapper">
          <img
            src={`${API}${flag.imagePath}`}
            alt={`Flag ${round}`}
            className="play-flag"
          />
        </div>

        <p className="play-timer">
          Time Remaining: {timeLeft}s
        </p>

        <button
          className="btn hint-btn"
          disabled={usedHints.length >= 3 || submitted}
          onClick={handleUseHint}
        >
          Use Hint ({usedHints.length}/3)
        </button>

        <div className="hints-list">
          {usedHints.map((h, i) => (
            <div key={i} className="hint-badge">
              🔍 {h}
            </div>
          ))}
        </div>

        <div className="play-input-group">
          <input
            type="text"
            value={guess}
            disabled={submitted}
            onChange={e => setGuess(e.target.value)}
            placeholder="Enter your guess"
            maxLength={60}
            className="guess-input"
          />
          <button
            className="btn submit-btn"
            disabled={submitted}
            onClick={handleSubmit}
          >
            {submitted ? 'Submitted' : 'Submit'}
          </button>
        </div>

        <p className="total-score">
          Your total so far: {Math.round(totalScore)}
        </p>

      </div>
    </div>
  )
}
