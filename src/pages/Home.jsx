// src/pages/Home.jsx
// Redesigned home page with proper layout for content and ads
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'
import { useSocket } from '../contexts/SocketContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'
import DuelModal from '../components/DuelModal'
import SoloModeModal from '../components/SoloModeModal'

// Game mode data for the cards
const GAME_MODES = [
  {
    id: 'countries',
    name: 'Country Flags',
    emoji: '🌍',
    count: 195,
    description: 'Guess flags of all 195 sovereign nations from around the world.',
    route: '/solo/countries'
  },
  {
    id: 'territories',
    name: 'Territories',
    emoji: '🏝️',
    count: 55,
    description: 'Test your knowledge of territories, dependencies, and special regions.',
    route: '/solo/territories'
  },
  {
    id: 'japan',
    name: 'Japanese Prefectures',
    emoji: '🗾',
    count: 47,
    description: 'Identify the unique emblems of all 47 Japanese prefectures.',
    route: '/solo/japan'
  },
  {
    id: 'us-states',
    name: 'US State Flags',
    emoji: '🇺🇸',
    count: 50,
    description: 'How well do you know American state flags? Find out!',
    route: '/solo/us-states'
  },
  {
    id: 'european',
    name: 'European Regional',
    emoji: '🇪🇺',
    count: 86,
    description: 'Regional flags from UK, Germany, France, Spain, Italy and more.',
    route: '/solo/european'
  },
  {
    id: 'blindfold',
    name: 'Blindfold Mode',
    emoji: '🙈',
    count: 195,
    description: 'The ultimate challenge! Flag starts hidden - reveal sections with wrong guesses.',
    route: '/solo/blindfold'
  }
]

export default function Home() {
  const { user } = useUser()
  const navigate = useNavigate()
  const { socket } = useSocket()
  const displayName = user.username || 'Player'
  const [onlineCount, setOnlineCount] = useState(0)
  const [onlineUsersList, setOnlineUsersList] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [showSoloModal, setShowSoloModal] = useState(false)
  const [selectedOpponent, setSelectedOpponent] = useState(null)

  useEffect(() => {
    if (!socket) return
    socket.on('start-duel', ({ sessionId }) => {
      navigate(`/play?mode=duel&session=${sessionId}`)
    })
    return () => { socket.off('start-duel') }
  }, [socket, navigate])

  // Register with the socket server
  useEffect(() => {
    if (!socket || !user.username) return
    socket.emit('register', {
      userId: user.userId,
      username: user.username,
      guest: user.guest
    })
  }, [socket, user.userId, user.username, user.guest])

  // Listen for online users updates
  useEffect(() => {
    if (!socket) return
    const handler = (users) => {
      setOnlineCount(users.length)
      setOnlineUsersList(users)
    }
    socket.on('online-users', handler)
    return () => {
      socket.off('online-users', handler)
    }
  }, [socket])

  return (
    <div className="page-container">
      <Header />

      <main className="page-content">
        {/* Hero Section */}
        <section className="home-hero">
          <p className="home-welcome">Welcome back, {displayName}!</p>
          <h1 className="home-title">Test Your Flag Knowledge</h1>
          <p className="home-tagline">
            Challenge yourself with flags from around the world
          </p>

          <div className="home-online-badge">
            <span className="home-online-dot"></span>
            <span>{onlineCount} {onlineCount === 1 ? 'player' : 'players'} online</span>
          </div>

          <div className="home-cta-buttons">
            <button
              className="home-cta-btn solo"
              onClick={() => setShowSoloModal(true)}
            >
              <span className="home-cta-icon">👤</span>
              <span className="home-cta-label">Solo</span>
              <span className="home-cta-sublabel">Play alone</span>
            </button>
            <button
              className="home-cta-btn duel"
              onClick={() => { setSelectedOpponent(null); setShowModal(true) }}
            >
              <span className="home-cta-icon">⚔️</span>
              <span className="home-cta-label">Duel</span>
              <span className="home-cta-sublabel">Challenge others</span>
            </button>
          </div>
        </section>

        {/* Ad Zone 1 */}
        <AdPlaceholder size="leaderboard" id="home-ad-1" />

        {/* Game Modes Section */}
        <section className="home-section">
          <h2 className="home-section-title">Choose Your Challenge</h2>
          <div className="game-modes-grid">
            {GAME_MODES.map((mode) => (
              <div
                key={mode.id}
                className="game-mode-card"
                onClick={() => navigate(mode.route)}
              >
                <div className="game-mode-header">
                  <span className="game-mode-emoji">{mode.emoji}</span>
                  <h3 className="game-mode-name">{mode.name}</h3>
                  <span className="game-mode-count">{mode.count} flags</span>
                </div>
                <p className="game-mode-desc">{mode.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ad Zone 2 */}
        <AdPlaceholder size="leaderboard" id="home-ad-2" />

        {/* Stats Section */}
        <section className="home-section">
          <h2 className="home-section-title">GuessTheFlag by the Numbers</h2>
          <div className="home-stats">
            <div className="home-stat">
              <p className="home-stat-value">433+</p>
              <p className="home-stat-label">Unique Flags</p>
            </div>
            <div className="home-stat">
              <p className="home-stat-value">6</p>
              <p className="home-stat-label">Game Modes</p>
            </div>
            <div className="home-stat">
              <p className="home-stat-value">2</p>
              <p className="home-stat-label">Play Styles</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modals */}
      {showSoloModal && (
        <SoloModeModal onClose={() => setShowSoloModal(false)} />
      )}

      {showModal && (
        <DuelModal
          users={onlineUsersList.filter(u => u.socketId !== socket?.id)}
          selectedId={selectedOpponent}
          onSelect={setSelectedOpponent}
          onSend={() => {
            socket.emit('invite', {
              toSocketId: selectedOpponent,
              from: { userId: user.userId, username: user.username }
            })
            setShowModal(false)
          }}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}
