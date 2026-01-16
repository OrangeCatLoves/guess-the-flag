// src/components/SoloModeModal.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

// Mode configurations
const MODES = [
  {
    id: 'countries',
    name: 'Country Flags',
    description: 'Guess flags of 195 countries. Build streaks for bonus points!',
    time: '3:00',
    emoji: '🌍',
    route: '/solo/countries',
    borderColor: '#4CAF50',
    bgColor: '#f0fff0',
    hoverBg: '#d4f5d4',
    textColor: '#2e7d32'
  },
  {
    id: 'territories',
    name: 'Territories',
    description: '55 territories and dependencies from around the world.',
    time: '0:30',
    emoji: '🏝️',
    route: '/solo/territories',
    borderColor: '#9c27b0',
    bgColor: '#faf0ff',
    hoverBg: '#f0d4ff',
    textColor: '#7b1fa2'
  },
  {
    id: 'japan',
    name: 'Japanese Prefectures',
    description: 'Guess flags of all 47 Japanese prefectures.',
    time: '0:30',
    emoji: '🗾',
    route: '/solo/japan',
    borderColor: '#e91e63',
    bgColor: '#fce4ec',
    hoverBg: '#f8bbd9',
    textColor: '#c2185b'
  },
  {
    id: 'us-states',
    name: 'US State Flags',
    description: 'Guess flags of all 50 US states. From Alabama to Wyoming!',
    time: '0:30',
    emoji: '🇺🇸',
    route: '/solo/us-states',
    borderColor: '#1976d2',
    bgColor: '#e3f2fd',
    hoverBg: '#bbdefb',
    textColor: '#0d47a1'
  },
  {
    id: 'european',
    name: 'European Regional',
    description: 'Guess flags of 86 European regions across 9 countries!',
    time: '0:45',
    emoji: '🇪🇺',
    route: '/solo/european',
    borderColor: '#ffc107',
    bgColor: '#fffde7',
    hoverBg: '#fff9c4',
    textColor: '#f57f17'
  },
  {
    id: 'blindfold',
    name: 'Blindfold',
    description: 'Flag starts hidden. Wrong guesses reveal sections. High risk, high reward!',
    time: '3:00',
    emoji: '🙈',
    route: '/solo/blindfold',
    borderColor: '#ff9800',
    bgColor: '#fff8e1',
    hoverBg: '#ffecb3',
    textColor: '#e65100'
  }
]

export default function SoloModeModal({ onClose }) {
  const navigate = useNavigate()

  const handleModeSelect = (route) => {
    onClose()
    navigate(route)
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '0.75rem',
          padding: '2rem',
          width: '90%',
          maxWidth: 500,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxSizing: 'border-box',
          textAlign: 'center'
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.5rem' }}>
          Select Solo Mode
        </h3>

        {/* Grid layout for modes */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {MODES.map(mode => (
            <button
              key={mode.id}
              onClick={() => handleModeSelect(mode.route)}
              style={{
                padding: '1.25rem 1rem',
                border: `2px solid ${mode.borderColor}`,
                borderRadius: '0.5rem',
                background: mode.bgColor,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = mode.hoverBg
                e.currentTarget.style.transform = 'scale(1.02)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = mode.bgColor
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '1.75rem' }}>{mode.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: mode.textColor }}>
                      {mode.name}
                    </span>
                    <span style={{
                      fontSize: '0.75rem',
                      background: mode.borderColor,
                      color: mode.id === 'european' ? '#333' : '#fff',
                      padding: '0.15rem 0.4rem',
                      borderRadius: '0.25rem',
                      fontWeight: 'bold'
                    }}>
                      {mode.time}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#555', marginTop: '0.25rem' }}>
                    {mode.description}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          style={{
            marginTop: '1.5rem',
            background: '#e0e0e0',
            color: '#333',
            border: 'none',
            padding: '0.6rem 1.5rem',
            borderRadius: '0.25rem',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
