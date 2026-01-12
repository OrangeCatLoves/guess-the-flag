// src/components/SoloModeModal.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function SoloModeModal({ onClose }) {
  const navigate = useNavigate()

  const handleModeSelect = (mode) => {
    onClose()
    if (mode === 'classic') {
      navigate('/solo/classic')
    } else {
      navigate('/solo/blindfold')
    }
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
          maxWidth: 420,
          boxSizing: 'border-box',
          textAlign: 'center'
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '1.5rem' }}>
          Select Solo Mode
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Classic Mode */}
          <button
            onClick={() => handleModeSelect('classic')}
            style={{
              padding: '1.25rem 1rem',
              border: '2px solid #4CAF50',
              borderRadius: '0.5rem',
              background: '#f0fff0',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#d4f5d4'
              e.currentTarget.style.transform = 'scale(1.02)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#f0fff0'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.75rem' }}>🎯</span>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#2e7d32' }}>
                  Classic
                </div>
                <div style={{ fontSize: '0.85rem', color: '#555', marginTop: '0.25rem' }}>
                  Guess flags with hints available. Build streaks for bonus points!
                </div>
              </div>
            </div>
          </button>

          {/* Blindfold Mode */}
          <button
            onClick={() => handleModeSelect('blindfold')}
            style={{
              padding: '1.25rem 1rem',
              border: '2px solid #9c27b0',
              borderRadius: '0.5rem',
              background: '#faf0ff',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#f0d4ff'
              e.currentTarget.style.transform = 'scale(1.02)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#faf0ff'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.75rem' }}>🙈</span>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#7b1fa2' }}>
                  Blindfold
                </div>
                <div style={{ fontSize: '0.85rem', color: '#555', marginTop: '0.25rem' }}>
                  Flag starts hidden. Wrong guesses reveal sections. High risk, high reward!
                </div>
              </div>
            </div>
          </button>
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
