// src/pages/SoloGenreResults.jsx
// Generic results component for all flag genre modes
import React from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

// Genre display names
const GENRE_NAMES = {
  countries: 'Country Flags',
  territories: 'Territories & Dependencies',
  japan: 'Japanese Prefectures',
  'us-states': 'US State Flags',
  european: 'European Regional'
}

// Genre colors
const GENRE_COLORS = {
  countries: '#4CAF50',
  territories: '#9c27b0',
  japan: '#e91e63',
  'us-states': '#1976d2',
  european: '#ffc107'
}

export default function SoloGenreResults() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useUser()
  const { genre } = useParams()

  // If no state, redirect home
  if (!state || typeof state.score !== 'number') {
    navigate('/home', { replace: true })
    return null
  }

  const { score, correctCount, skippedCount } = state
  const displayName = user.username || 'Player'
  const genreName = GENRE_NAMES[genre] || genre
  const genreColor = GENRE_COLORS[genre] || '#4CAF50'

  return (
    <div className="page-container">
      <Header minimal />
      <main className="page-content">
        <div className="content-card results-card" style={{ margin: '0 auto' }}>

        {/* Genre badge */}
        <div style={{
          display: 'inline-block',
          background: genreColor,
          color: genre === 'european' ? '#333' : '#fff',
          padding: '0.25rem 0.75rem',
          borderRadius: '0.25rem',
          fontSize: '0.85rem',
          fontWeight: 'bold',
          marginBottom: '1rem'
        }}>
          {genreName}
        </div>

        {/* Title */}
        <h1 className="results-title">Well done, {displayName}!</h1>

        {/* Scores */}
        <div className="results-scores">
          <p><strong>Score:</strong> {score.toFixed(2)}</p>
          <p><strong>Correct Answers:</strong> {correctCount}</p>
          <p><strong>Skipped:</strong> {skippedCount}</p>
        </div>

        {/* Guest prompt */}
        {user.guest && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'rgba(33, 150, 243, 0.1)',
            borderRadius: '0.5rem',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0, color: '#1976d2' }}>
              Create an account to save your scores and compete on the leaderboard!
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          marginTop: '1.5rem'
        }}>
          <button
            className="btn"
            style={{ background: genreColor, color: genre === 'european' ? '#333' : '#fff' }}
            onClick={() => navigate(`/solo/${genre}`)}
          >
            Play Again
          </button>
          <button
            className="btn btn-back"
            onClick={() => navigate('/home')}
          >
            Back to Home
          </button>
        </div>

        </div>

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="solo-results-ad" />
      </main>
      <Footer />
    </div>
  )
}
