// src/pages/SoloResults.jsx
import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'

export default function SoloResults() {
  const { state } = useLocation()
  const navigate  = useNavigate()
  const { user }  = useUser()

  // If no state, redirect home
  if (!state || typeof state.score !== 'number') {
    navigate('/home', { replace: true })
    return null
  }

  const { score, correctCount, skippedCount } = state
  const displayName = user.username || 'Player'

  return (
    <div className="app-container">
      <div className="content-card results-card">

        {/* Title */}
        <h1 className="results-title">Well done, {displayName}!</h1>

        {/* Scores */}
        <div className="results-scores">
          <p><strong>Score:</strong>         {score.toFixed(2)}</p>
          <p><strong>Correct Answers:</strong> {correctCount}</p>
          <p><strong>Skipped:</strong>         {skippedCount}</p>
        </div>

        {/* Back button */}
        <button
          className="btn btn-back"
          onClick={() => navigate('/home')}
        >
          Back to Home
        </button>

      </div>
    </div>
  )
}
