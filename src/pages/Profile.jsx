// src/pages/Profile.jsx
// User profile page with stats and rankings
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useUser } from '../contexts/UserContext'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

// Format number with commas
const formatNumber = (num) => {
  return Math.round(num).toLocaleString()
}

// Format date
const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export default function Profile() {
  const { username } = useParams()
  const { user } = useUser()
  const navigate = useNavigate()
  const API = import.meta.env.VITE_API_URL

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const isOwnProfile = user.username && user.username.toLowerCase() === username?.toLowerCase()
  const isGuest = user.guest

  useEffect(() => {
    if (!username) return

    setLoading(true)
    setError(null)

    axios.get(`${API}/api/profile/${encodeURIComponent(username)}`)
      .then(res => {
        setProfile(res.data)
      })
      .catch(err => {
        if (err.response?.status === 404) {
          setError('User not found')
        } else {
          setError('Could not load profile')
        }
      })
      .finally(() => setLoading(false))
  }, [username, API])

  // Guest prompt component
  const GuestPrompt = () => (
    <div className="profile-guest-prompt">
      <div className="guest-prompt-icon">👤</div>
      <h2>Track Your Progress</h2>
      <p>Create an account to save your scores, compete on leaderboards, and track your improvement over time!</p>
      <button className="btn" onClick={() => navigate('/')}>
        Sign Up Now
      </button>
    </div>
  )

  // Stat card component
  const StatCard = ({ title, icon, best, last, rank, totalUsers, onClick }) => (
    <div className="profile-stat-card" onClick={onClick} style={onClick ? { cursor: 'pointer' } : {}}>
      <div className="stat-card-header">
        <span className="stat-card-icon">{icon}</span>
        <span className="stat-card-title">{title}</span>
      </div>
      <div className="stat-card-score">{formatNumber(best)}</div>
      {last > 0 && (
        <div className="stat-card-last">Last: {formatNumber(last)}</div>
      )}
      <div className="stat-card-rank">
        Rank #{rank} <span className="stat-card-total">of {totalUsers}</span>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="page-container">
        <Header />
        <main className="page-content">
          <div className="content-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p>Loading profile...</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-container">
        <Header />
        <main className="page-content">
          <div className="content-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h2 style={{ color: '#e53935' }}>{error}</h2>
            <p style={{ color: '#666', marginTop: '1rem' }}>
              The user "{username}" doesn't exist or their profile is unavailable.
            </p>
            <button className="btn" onClick={() => navigate('/leaderboard')} style={{ marginTop: '1rem' }}>
              View Leaderboard
            </button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // Show guest prompt if viewing own profile as guest
  if (isGuest && !username) {
    return (
      <div className="page-container">
        <Header />
        <main className="page-content">
          <div className="content-card">
            <GuestPrompt />
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="profile-container">
          {/* Profile Header */}
          <div className="profile-header-card">
            <div className="profile-avatar">
              {profile.username.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h1 className="profile-username">
                {profile.username}
                {isOwnProfile && <span className="profile-you-badge">(You)</span>}
              </h1>
              <p className="profile-joined">Member since {formatDate(profile.createdAt)}</p>
            </div>
            <div className="profile-overall-rank">
              <div className="overall-rank-label">Overall Rank</div>
              <div className="overall-rank-value">#{profile.stats.unified.rank}</div>
              <div className="overall-rank-score">{formatNumber(profile.stats.unified.score)} pts</div>
            </div>
          </div>

          {/* Solo Scores Section */}
          <div className="profile-section">
            <h2 className="profile-section-title">
              <span className="section-icon">🏳️</span>
              Solo Best Scores
            </h2>
            <div className="profile-stats-grid">
              <StatCard
                title="Countries"
                icon="🌍"
                best={profile.stats.solo.countries.best}
                last={profile.stats.solo.countries.last}
                rank={profile.stats.solo.countries.rank}
                totalUsers={profile.totalUsers}
              />
              <StatCard
                title="Territories"
                icon="🏝️"
                best={profile.stats.solo.territories.best}
                last={profile.stats.solo.territories.last}
                rank={profile.stats.solo.territories.rank}
                totalUsers={profile.totalUsers}
              />
              <StatCard
                title="Japan"
                icon="🗾"
                best={profile.stats.solo.japan.best}
                last={profile.stats.solo.japan.last}
                rank={profile.stats.solo.japan.rank}
                totalUsers={profile.totalUsers}
              />
              <StatCard
                title="US States"
                icon="🇺🇸"
                best={profile.stats.solo.usStates.best}
                last={profile.stats.solo.usStates.last}
                rank={profile.stats.solo.usStates.rank}
                totalUsers={profile.totalUsers}
              />
              <StatCard
                title="European"
                icon="🇪🇺"
                best={profile.stats.solo.european.best}
                last={profile.stats.solo.european.last}
                rank={profile.stats.solo.european.rank}
                totalUsers={profile.totalUsers}
              />
              <StatCard
                title="Blindfold"
                icon="🙈"
                best={profile.stats.blindfold.best}
                last={profile.stats.blindfold.last}
                rank={profile.stats.blindfold.rank}
                totalUsers={profile.totalUsers}
              />
            </div>
          </div>

          {/* Duel Stats Section */}
          <div className="profile-section">
            <h2 className="profile-section-title">
              <span className="section-icon">⚔️</span>
              Duel Record
            </h2>
            <div className="profile-duel-stats">
              <div className="duel-stat">
                <div className="duel-stat-value wins">{profile.stats.duel.victories}</div>
                <div className="duel-stat-label">Wins</div>
              </div>
              <div className="duel-stat">
                <div className="duel-stat-value losses">
                  {profile.stats.duel.gamesPlayed - profile.stats.duel.victories}
                </div>
                <div className="duel-stat-label">Losses</div>
              </div>
              <div className="duel-stat">
                <div className="duel-stat-value winrate">{profile.stats.duel.winRate}%</div>
                <div className="duel-stat-label">Win Rate</div>
              </div>
              <div className="duel-stat">
                <div className="duel-stat-value rank">#{profile.stats.duel.rank}</div>
                <div className="duel-stat-label">Duel Rank</div>
              </div>
            </div>
            <div className="duel-games-played">
              Total Games Played: {profile.stats.duel.gamesPlayed}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="profile-actions">
            <button className="btn" onClick={() => navigate('/leaderboard')}>
              View Leaderboard
            </button>
            {isOwnProfile && (
              <button className="btn btn-solo" onClick={() => navigate('/home')}>
                Play Now
              </button>
            )}
          </div>

          {/* Ad: after the action buttons, never between the stats and the buttons */}
          <AdPlaceholder id="profile-ad" variant="content" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
