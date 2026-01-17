// src/pages/Leaderboard.jsx
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useUser } from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'
import '../index.css'

// Format number with commas (e.g., 132360 -> 132,360)
const formatNumber = (num) => {
  return Math.round(num).toLocaleString()
}

// Mode configurations
const MODES = {
  unified: {
    label: 'Overall',
    endpoint: 'unified',
    color: '#333',
    description: 'Combined score across all game modes'
  },
  solo: {
    label: 'Solo: Countries',
    endpoint: 'solo',
    color: '#4CAF50',
    description: '195 country flags'
  },
  territories: {
    label: 'Solo: Territories',
    endpoint: 'territories',
    color: '#9c27b0',
    description: '55 territories & dependencies'
  },
  japan: {
    label: 'Solo: Japan',
    endpoint: 'japan',
    color: '#e91e63',
    description: '47 Japanese prefectures'
  },
  'us-states': {
    label: 'Solo: US States',
    endpoint: 'us-states',
    color: '#1976d2',
    description: '50 US state flags'
  },
  european: {
    label: 'Solo: European',
    endpoint: 'european',
    color: '#ffc107',
    description: '86 European regional flags'
  },
  blindfold: {
    label: 'Solo: Blindfold',
    endpoint: 'blindfold',
    color: '#7b1fa2',
    description: 'Hidden flag challenge'
  },
  duel: {
    label: 'Duel',
    endpoint: 'duel',
    color: '#f44336',
    description: '1v1 competitive matches'
  }
}

export default function Leaderboard() {
  const { user } = useUser()
  const navigate = useNavigate()
  const API = `${import.meta.env.VITE_API_URL}/api/leaderboard`

  const [mode, setMode] = useState('unified')
  const [entries, setEntries] = useState([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const limit = 50
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const currentMode = MODES[mode]

  useEffect(() => {
    setLoading(true)
    setError(null)

    axios.get(`${API}/${currentMode.endpoint}?page=${page}`)
      .then(res => {
        setEntries(res.data.entries || [])
        setTotal(res.data.total || 0)
      })
      .catch(() => setError('Could not load leaderboard'))
      .finally(() => setLoading(false))
  }, [mode, page])

  const highlightSelf = e => e.username === user.username

  const handleModeChange = (e) => {
    setMode(e.target.value)
    setPage(1)
  }

  // Render score based on mode
  const renderScore = (entry) => {
    if (mode === 'unified') {
      return (
        <div>
          <div style={{ fontSize: '1.1em', fontWeight: 'bold' }}>
            {formatNumber(entry.unified_score ?? 0)}
          </div>
          <div style={{ fontSize: '0.75em', color: '#666', marginTop: 4 }}>
            Duel: {entry.duel_victories ?? 0}W ({entry.win_rate ?? 0}%)
          </div>
        </div>
      )
    }

    if (mode === 'duel') {
      return (
        <div>
          <div>Wins: {formatNumber(entry.duel_victories ?? 0)}</div>
          {entry.duel_games_played !== undefined && (
            <div style={{ fontSize: '0.85em', color: '#666' }}>
              Games: {formatNumber(entry.duel_games_played)} ({entry.duel_games_played > 0 ? Math.round((entry.duel_victories / entry.duel_games_played) * 100) : 0}%)
            </div>
          )}
        </div>
      )
    }

    // Solo modes (including blindfold)
    const scoreKey = mode === 'solo' ? 'best_solo_score' :
                     mode === 'blindfold' ? 'best_blindfold_score' :
                     mode === 'territories' ? 'best_territories_score' :
                     mode === 'japan' ? 'best_japan_score' :
                     mode === 'us-states' ? 'best_us_states_score' :
                     mode === 'european' ? 'best_european_score' : 'best_solo_score'

    const lastScoreKey = scoreKey.replace('best_', 'last_best_')

    return (
      <>
        <div>Best: {formatNumber(entry[scoreKey] ?? 0)}</div>
        {entry[lastScoreKey] !== undefined && (
          <div style={{ fontSize: '0.85em', color: '#666' }}>
            Last: {formatNumber(entry[lastScoreKey] ?? 0)}
          </div>
        )}
      </>
    )
  }

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="content-card leaderboard-card" style={{ maxWidth: 650, width: '90%', margin: '0 auto' }}>
          <h1 style={{ textAlign: 'center', marginBottom: 8 }}>Leaderboard</h1>

          {/* Mode selector dropdown */}
          <div style={{ marginBottom: 20, textAlign: 'center' }}>
            <select
              value={mode}
              onChange={handleModeChange}
              style={{
                padding: '10px 16px',
                fontSize: '1rem',
                borderRadius: '8px',
                border: `2px solid ${currentMode.color}`,
                background: '#fff',
                color: '#333',
                cursor: 'pointer',
                minWidth: '220px',
                fontWeight: 'bold'
              }}
            >
              <optgroup label="Overall">
                <option value="unified">Overall Rankings</option>
              </optgroup>
              <optgroup label="Solo Modes">
                <option value="solo">Solo: Country Flags</option>
                <option value="territories">Solo: Territories</option>
                <option value="japan">Solo: Japanese Prefectures</option>
                <option value="us-states">Solo: US State Flags</option>
                <option value="european">Solo: European Regional</option>
                <option value="blindfold">Solo: Blindfold</option>
              </optgroup>
              <optgroup label="Multiplayer">
                <option value="duel">Duel Mode</option>
              </optgroup>
            </select>
            <p style={{ fontSize: '0.85em', color: '#666', marginTop: 8 }}>
              {currentMode.description}
            </p>
          </div>

          {/* Column headers */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '8px 12px',
            background: currentMode.color,
            color: mode === 'european' ? '#333' : '#fff',
            borderRadius: '8px 8px 0 0',
            fontWeight: 'bold',
            fontSize: '0.9em'
          }}>
            <span>Rank</span>
            <span>Player</span>
            <span>{mode === 'unified' ? 'Score' : mode === 'duel' ? 'Wins' : 'Best Score'}</span>
          </div>

          {loading && <p style={{ textAlign: 'center', padding: 20 }}>Loading...</p>}
          {error && <p style={{ textAlign: 'center', color: 'red', padding: 20 }}>{error}</p>}

          {!loading && !error && (
            <div style={{ display: 'grid', gap: 0 }}>
              {entries.length === 0 ? (
                <p style={{ textAlign: 'center', padding: 20, color: '#666' }}>
                  No entries yet. Be the first to play!
                </p>
              ) : (
                entries.map((e, i) => {
                  const rank = (page - 1) * limit + i + 1
                  const isTop3 = rank <= 3
                  const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32']

                  return (
                    <div
                      key={i}
                      className="player-card"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px',
                        background: highlightSelf(e) ? '#FFFDE7' : i % 2 === 0 ? '#fff' : '#f9f9f9',
                        borderLeft: highlightSelf(e) ? `4px solid ${currentMode.color}` : 'none',
                        borderBottom: '1px solid #eee'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
                        <strong style={{
                          width: 36,
                          textAlign: 'center',
                          background: isTop3 ? medalColors[rank - 1] : 'transparent',
                          color: isTop3 ? '#fff' : '#333',
                          borderRadius: isTop3 ? '50%' : 0,
                          padding: isTop3 ? '4px 0' : 0,
                          fontSize: isTop3 ? '0.9em' : '1em'
                        }}>
                          {rank}
                        </strong>
                        <span
                          style={{
                            fontWeight: highlightSelf(e) ? 'bold' : 'normal',
                            cursor: 'pointer',
                            color: '#1976d2',
                            textDecoration: 'none'
                          }}
                          onClick={() => navigate(`/profile/${e.username}`)}
                          onMouseEnter={(ev) => ev.target.style.textDecoration = 'underline'}
                          onMouseLeave={(ev) => ev.target.style.textDecoration = 'none'}
                        >
                          {e.username}
                          {highlightSelf(e) && <span style={{ color: '#666', fontSize: '0.8em' }}> (you)</span>}
                        </span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: 100 }}>
                        {renderScore(e)}
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          )}

          {/* Pagination */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 16,
            padding: '12px 0',
            borderTop: '1px solid #eee'
          }}>
            <button
              className="btn btn-back"
              disabled={page === 1}
              onClick={() => setPage(p => Math.max(p - 1, 1))}
              style={{ opacity: page === 1 ? 0.5 : 1 }}
            >
              Prev
            </button>

            <span style={{ color: '#666' }}>Page {page} of {totalPages}</span>

            <button
              className="btn btn-back"
              disabled={page >= totalPages}
              onClick={() => setPage(p => p + 1)}
              style={{ opacity: page >= totalPages ? 0.5 : 1 }}
            >
              Next
            </button>
          </div>

          {/* Scoring info for unified */}
          {mode === 'unified' && (
            <div style={{
              marginTop: 16,
              padding: 12,
              background: '#f5f5f5',
              borderRadius: 8,
              fontSize: '0.85em',
              color: '#666'
            }}>
              <strong>Scoring:</strong> Sum of all solo modes + blindfold + duel score.
              <br />
              <span style={{ fontSize: '0.9em' }}>
                Duel contributes ~20-25% based on wins (capped at 100) and win rate.
              </span>
            </div>
          )}

          <p style={{ marginTop: 12, textAlign: 'center', color: '#555', fontSize: '0.9em' }}>
            Only registered users appear here - sign up to join!
          </p>
        </div>

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="leaderboard-ad" />
      </main>
      <Footer />
    </div>
  )
}
