// src/components/Header.jsx
// Global navigation header component
import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Header({ minimal = false }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { path: '/home', label: 'Home' },
    { path: '/how-to-play', label: 'How to Play' },
    { path: '/about', label: 'About' },
    { path: '/leaderboard', label: 'Leaderboard' },
    { path: '/contact', label: 'Contact' }
  ]

  const isActive = (path) => location.pathname === path

  // Minimal header for results pages - just logo
  if (minimal) {
    return (
      <header className="site-header">
        <div className="header-content">
          <div className="header-logo" onClick={() => navigate('/home')}>
            <span className="header-logo-icon">🚩</span>
            <span className="header-logo-text">GuessTheFlag</span>
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="site-header">
      <div className="header-content">
        {/* Logo */}
        <div className="header-logo" onClick={() => navigate('/home')}>
          <span className="header-logo-icon">🚩</span>
          <span className="header-logo-text">GuessTheFlag</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <button
            key={link.path}
            onClick={() => {
              navigate(link.path)
              setMobileMenuOpen(false)
            }}
            className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  )
}
