// src/pages/Home.jsx
// Redesigned home page with proper layout for content and ads
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../contexts/UserContext'
import { useSocket } from '../contexts/SocketContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'
import DuelModal from '../components/DuelModal'
import SoloModeModal from '../components/SoloModeModal'

// Format number with commas (e.g., 132360 -> 132,360)
const formatNumber = (num) => {
  return Math.round(num).toLocaleString()
}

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
    count: 48,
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
  const [topPlayers, setTopPlayers] = useState([])
  const [userRank, setUserRank] = useState(null)
  const [leaderboardLoading, setLeaderboardLoading] = useState(true)

  useEffect(() => {
    if (!socket) return
    socket.on('start-duel', ({ sessionId }) => {
      navigate(`/play?mode=duel&session=${sessionId}`)
    })
    return () => { socket.off('start-duel') }
  }, [socket, navigate])

  // Register with the socket server
  // Server uses JWT from socket connection for authentication
  useEffect(() => {
    if (!socket || !user.username) return
    socket.emit('register')
  }, [socket, user.username])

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

  // Fetch top players for mini leaderboard
  useEffect(() => {
    const API = `${import.meta.env.VITE_API_URL}/api/leaderboard`
    setLeaderboardLoading(true)

    axios.get(`${API}/unified?page=1`)
      .then(res => {
        const entries = res.data.entries || []
        setTopPlayers(entries.slice(0, 10))

        // Find current user's rank if not in top 10
        if (user.username && !user.guest) {
          const userIndex = entries.findIndex(e => e.username === user.username)
          if (userIndex >= 10) {
            setUserRank({
              rank: userIndex + 1,
              score: entries[userIndex].unified_score
            })
          } else if (userIndex === -1) {
            // User not in first page, they might be ranked lower
            // For simplicity, we'll just show they're not ranked yet
            setUserRank(null)
          } else {
            setUserRank(null) // User is in top 10, no need to show separately
          }
        }
      })
      .catch(() => {
        setTopPlayers([])
      })
      .finally(() => setLeaderboardLoading(false))
  }, [user.username, user.guest])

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

        {/* Ad: between the game modes and the stats */}
        <AdPlaceholder id="home-ad-mid" variant="home" />

        {/* Stats Section */}
        <section className="home-section">
          <h2 className="home-section-title">GuessTheFlag by the Numbers</h2>
          <div className="home-stats-grid">
            <div className="home-stat-card">
              <div className="home-stat-icon">🏳️</div>
              <p className="home-stat-value">426</p>
              <p className="home-stat-label">Unique Flags</p>
              <p className="home-stat-sublabel">From 6 categories worldwide</p>
            </div>
            <div className="home-stat-card">
              <div className="home-stat-icon">🎮</div>
              <p className="home-stat-value">6</p>
              <p className="home-stat-label">Game Modes</p>
              <p className="home-stat-sublabel">Countries, territories & more</p>
            </div>
            <div className="home-stat-card">
              <div className="home-stat-icon">⚔️</div>
              <p className="home-stat-value">2</p>
              <p className="home-stat-label">Play Styles</p>
              <p className="home-stat-sublabel">Solo practice or duel friends</p>
            </div>
            <div className="home-stat-card">
              <div className="home-stat-icon">🌍</div>
              <p className="home-stat-value">195</p>
              <p className="home-stat-label">Countries</p>
              <p className="home-stat-sublabel">Every UN-recognized nation</p>
            </div>
          </div>
        </section>

        {/* Mini Leaderboard Section */}
        <section className="home-section">
          <h2 className="home-section-title">Top Players</h2>
          <div className="mini-leaderboard">
            {leaderboardLoading ? (
              <p style={{ textAlign: 'center', padding: 20, color: '#666' }}>Loading...</p>
            ) : topPlayers.length === 0 ? (
              <p style={{ textAlign: 'center', padding: 20, color: '#666' }}>
                No players yet. Be the first!
              </p>
            ) : (
              <>
                <div className="mini-leaderboard-header">
                  <span>Rank</span>
                  <span>Player</span>
                  <span>Score</span>
                </div>
                {topPlayers.map((player, idx) => {
                  const rank = idx + 1
                  const isCurrentUser = player.username === user.username
                  const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32']

                  return (
                    <div
                      key={idx}
                      className={`mini-leaderboard-row ${isCurrentUser ? 'highlight' : ''}`}
                    >
                      <span className={`mini-leaderboard-rank ${rank <= 3 ? 'medal' : ''}`}
                        style={rank <= 3 ? { background: medalColors[rank - 1] } : {}}
                      >
                        {rank}
                      </span>
                      <span
                        className="mini-leaderboard-name clickable-username"
                        onClick={() => navigate(`/profile/${player.username}`)}
                      >
                        {player.username}
                        {isCurrentUser && <span className="you-badge">(you)</span>}
                      </span>
                      <span className="mini-leaderboard-score">
                        {formatNumber(player.unified_score ?? 0)}
                      </span>
                    </div>
                  )
                })}

                {/* Show user's rank if not in top 10 */}
                {userRank && (
                  <>
                    <div className="mini-leaderboard-divider">...</div>
                    <div className="mini-leaderboard-row highlight">
                      <span className="mini-leaderboard-rank">{userRank.rank}</span>
                      <span className="mini-leaderboard-name">
                        {user.username}
                        <span className="you-badge">(you)</span>
                      </span>
                      <span className="mini-leaderboard-score">
                        {formatNumber(userRank.score ?? 0)}
                      </span>
                    </div>
                  </>
                )}

                <button
                  className="btn mini-leaderboard-btn"
                  onClick={() => navigate('/leaderboard')}
                >
                  View Full Leaderboard
                </button>
              </>
            )}
          </div>
        </section>

        {/* Ad: end of the page content, above the footer */}
        <AdPlaceholder id="home-ad-bottom" variant="home" />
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
