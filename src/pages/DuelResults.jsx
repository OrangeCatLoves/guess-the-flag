import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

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
    <div className="page-container">
      <Header minimal />
      <main className="page-content">
        <div className="content-card results-card" style={{ margin: '0 auto' }}>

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

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="duel-results-ad" />
      </main>
      <Footer />
    </div>
  )
}
