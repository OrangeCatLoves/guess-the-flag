// src/pages/SoloBlindfoldfResults.jsx
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

export default function SoloBlindfoldfResults() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user } = useUser()

  // If no state, redirect home
  if (!state || typeof state.score !== 'number') {
    navigate('/home', { replace: true })
    return null
  }

  const { score, correctCount, skippedCount } = state
  const displayName = user.username || 'Player'

  return (
    <div className="page-container">
      <Header minimal />
      <main className="page-content">
        <div className="content-card results-card" style={{ margin: '0 auto' }}>

        {/* Title */}
        <h1 className="results-title">
          <span style={{ marginRight: '0.5rem' }}>🙈</span>
          Blindfold Complete!
        </h1>

        <h2 style={{ textAlign: 'center', color: '#666', marginBottom: '1.5rem' }}>
          {displayName}
        </h2>

        {/* Scores */}
        <div className="results-scores">
          <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
            <strong>Final Score:</strong> {score}
          </p>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            <p>
              <strong>Correct Guesses:</strong> {correctCount}
            </p>
            <p>
              <strong>Skipped:</strong> {skippedCount}
            </p>
          </div>
        </div>

        {/* Performance message */}
        <div className="blindfold-performance">
          {score >= 5000 && <p>Outstanding! You're a flag master!</p>}
          {score >= 2500 && score < 5000 && <p>Great performance! Keep practicing!</p>}
          {score >= 1000 && score < 2500 && <p>Good effort! Room for improvement.</p>}
          {score < 1000 && <p>Keep trying! Blindfold mode is challenging.</p>}
        </div>

        {/* Guest account prompt */}
        {user.guest && (
          <div
            style={{
              marginTop: '1rem',
              padding: '0.75rem 1rem',
              background: 'rgba(33, 150, 243, 0.1)',
              border: '1px solid rgba(33, 150, 243, 0.3)',
              borderRadius: '0.5rem',
              textAlign: 'center',
              fontSize: '0.9rem',
              color: '#1565c0'
            }}
          >
            <p style={{ margin: 0 }}>
              Create an account to save your scores and compete on the leaderboard!
              <br />
              <span style={{ fontWeight: 'bold' }}>Can you dethrone the CountryFlagsGod?</span>
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div
          style={{
            marginTop: '1.5rem',
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}
        >
          <button
            className="btn btn-blindfold"
            onClick={() => navigate('/solo/blindfold')}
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
        <AdPlaceholder size="leaderboard" id="blindfold-results-ad" />
      </main>
      <Footer />
    </div>
  )
}
