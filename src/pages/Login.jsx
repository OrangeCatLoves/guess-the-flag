import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useUser } from '../contexts/UserContext'

export default function Login() {
  const { login } = useUser() // get login function from context
  const [mode, setMode] = useState('login')           // 'login' | 'register' | 'change'
  const [identifier, setIdentifier] = useState('')    // username/email for login
  const [username, setUsername] = useState('')        // for registration
  const [email, setEmail]         = useState('')      // for registration
  const [password, setPassword]   = useState('')
  const [oldPassword, setOld]     = useState('')      // for change
  const [newPassword, setNew]     = useState('')
  const nav = useNavigate()
  const API = import.meta.env.VITE_API_URL

  // Login with username OR email
  const handleLogin = async () => {
    try {
      const { data } = await axios.post(`${API}/auth/login`, {
        identifier,
        password
      })
      axios.defaults.headers.common['Authorization'] = 'Bearer ' + data.token
      login({
        userId: data.userId,
        username: data.displayName,
        token: data.token,
        guest: false
      })
      alert('Logged in!')
      nav('/home')
    } catch (e) {
      alert(e.response?.data?.error || 'Login failed')
    }
  }

  // Register needs username + email + password
  const handleRegister = async () => {
    try {
      await axios.post(`${API}/auth/register`, {
        username,
        email,
        password
      })
      alert('Account created! Please log in.')
      setMode('login')
    } catch (e) {
      alert(e.response?.data?.error || 'Registration failed')
    }
  }

  // Change password (JWT stored)
  const handleChange = async () => {
    const token = localStorage.getItem('token')
    if (!token) return alert('Please login first.')
    try {
      await axios.post(`${API}/auth/change-password`, {
        identifier,
        oldPassword,
        newPassword
      }, {
        headers: { Authorization: 'Bearer ' + token }
      })
      alert('Password changed!')
      setMode('login')
    } catch (e) {
      alert(e.response?.data?.error || 'Change failed')
    }
  }

  // — GUEST LOGIN
  const handleGuest = async () => {
    try {
        const { data } = await axios.post(`${API}/auth/guest`)
        axios.defaults.headers.common['Authorization'] = 'Bearer ' + data.token
        login({
          userId: null,
          username: data.displayName,
          token: data.token,
          guest: true
        })
        alert(`Playing as ${data.displayName}`)
        nav('/home')
    } catch {
        alert('Could not start guest session')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">GuessTheFlag</h1>

        {/* Mode Tabs */}
        <div className="login-tabs">
          <button
            className={`tab-btn ${mode==='login'?'active':''}`}
            onClick={() => setMode('login')}
          >Login</button>
          <button
            className={`tab-btn ${mode==='register'?'active':''}`}
            onClick={() => setMode('register')}
          >Sign Up</button>
          <button
            className={`tab-btn ${mode==='change'?'active':''}`}
            onClick={() => setMode('change')}
          >Change Password</button>
        </div>

        {/* Guest */}
        <button className="btn btn-guest" onClick={handleGuest}>
          Play as Guest
        </button>

        {/* Form */}
        <div className="login-form">
          {mode === 'login' && (
            <>
              <input
                className="input-field"
                placeholder="Username or Email"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
              />
              <input
                className="input-field"
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleLogin}>
                Login
              </button>
              <p>
                Sign up to compete on the leaderboard and save your progress!
              </p>
            </>
          )}

          {mode === 'register' && (
            <>
              <input
                className="input-field"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
              />
              <input
                className="input-field"
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <input
                className="input-field"
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleRegister}>
                Create Account
              </button>
            </>
          )}

          {mode === 'change' && (
            <>
              <input
                className="input-field"
                placeholder="Username or Email"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
              />
              <input
                className="input-field"
                type="password"
                placeholder="Old Password"
                value={oldPassword}
                onChange={e => setOld(e.target.value)}
              />
              <input
                className="input-field"
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={e => setNew(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleChange}>
                Change Password
              </button>
            </>
          )}
        </div>

        {/* Learn More Links */}
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/how-to-play" className="btn" style={{ background: '#9c27b0', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
            How to Play
          </Link>
          <Link to="/about" className="btn" style={{ background: '#2196f3', fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
            About
          </Link>
        </div>

        {/* Legal Links */}
        <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#666' }}>
          By using GuessTheFlag, you agree to our{' '}
          <Link to="/terms" style={{ color: '#1976d2' }}>Terms of Service</Link>
          {' '}and{' '}
          <Link to="/privacy" style={{ color: '#1976d2' }}>Privacy Policy</Link>
        </p>
        <p style={{ fontSize: '0.85rem', color: '#666' }}>
          <Link to="/contact" style={{ color: '#1976d2' }}>Contact Us</Link>
        </p>
      </div>
    </div>
  )
}
