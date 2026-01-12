import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function DuelResults() {
  const { state } = useLocation()
  const nav       = useNavigate()

  if (!state?.you || !state?.opponent) {
    nav('/', { replace: true })
    return null
  }

  const { you, opponent } = state
  const resultText =
    you.score >  opponent.score ? 'You Won!' :
    you.score <  opponent.score ? 'You Lost!' :
                                  "It's a Tie!"

  return (
    <div className="app-container">
      <div className="content-card results-card">

        {/* Title */}
        <h1 className="results-title">Game Over</h1>

        {/* Scores */}
        <div className="results-scores">
          <p><strong>You:</strong>     {you.score.toFixed(0)}</p>
          <p><strong>Opponent:</strong> {opponent.score.toFixed(0)}</p>
        </div>

        {/* Outcome */}
        <h2 className="results-outcome">{resultText}</h2>

        {/* Back button */}
        <button
          className="btn btn-back"
          onClick={() => nav('/home')}
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}
