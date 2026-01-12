// src/pages/Leaderboard.jsx
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useUser } from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom'
import '../index.css'

export default function Leaderboard() {
  const { user }      = useUser()
  const navigate      = useNavigate()
  const API           = `${import.meta.env.VITE_API_URL}/api/leaderboard`

  const [mode, setMode]       = useState('solo')
  const [entries, setEntries] = useState([])
  const [page, setPage]       = useState(1)
  const [total, setTotal]     = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const limit = 50
  const totalPages = Math.max(1, Math.ceil(total / limit))

  useEffect(() => {
    setLoading(true)
    setError(null)

    axios.get(`${API}/${mode}?page=${page}`)
      .then(res => {
        setEntries(res.data.entries || [])
        setTotal(res.data.total || 0)
      })
      .catch(() => setError('Could not load leaderboard'))
      .finally(() => setLoading(false))
  }, [mode, page])

  const highlightSelf = e => e.username === user.username

  return (
    <div className="app-container" style={{ justifyContent:'center', alignItems:'center' }}>
      <div className="content-card leaderboard-card" style={{ maxWidth:600, width:'90%' }}>
        <h1 style={{ textAlign:'center' }}>Leaderboard</h1>

        <div style={{ display:'flex', gap:'0.5rem', justifyContent:'center', marginBottom:16, flexWrap:'wrap' }}>
          <button
            className={`btn btn-solo${mode==='solo'?' active':''}`}
            onClick={()=>{ setMode('solo'); setPage(1) }}
          >Solo Classic</button>
          <button
            className={`btn${mode==='blindfold'?' active':''}`}
            style={{
              background: mode === 'blindfold' ? '#7b1fa2' : '#9c27b0',
              color: '#fff',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              cursor: 'pointer'
            }}
            onClick={()=>{ setMode('blindfold'); setPage(1) }}
          >Solo Blindfold</button>
          <button
            className={`btn btn-duel${mode==='duel'?' active':''}`}
            onClick={()=>{ setMode('duel'); setPage(1) }}
          >Duel Classic</button>
        </div>

        {loading && <p style={{ textAlign:'center' }}>Loading…</p>}
        {error   && <p style={{ textAlign:'center', color:'red' }}>{error}</p>}

        {!loading && !error && (
          <div style={{ display:'grid', gap:12 }}>
            {entries.map((e,i) => (
              <div
                key={i}
                className="player-card"
                style={{
                  display:'flex', justifyContent:'space-between', alignItems:'center',
                  padding:12, borderRadius:8,
                  background: highlightSelf(e)? '#FFFDE7' : '#fff',
                  boxShadow:'0 1px 4px rgba(0,0,0,0.1)'
                }}
              >
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <strong style={{ width:24 }}>{(page-1)*limit + i + 1}.</strong>
                  <span>{e.username}</span>
                </div>
                <div style={{ textAlign:'right' }}>
                  {mode==='solo' && (
                    <>
                      <div>Best: {(e.bestsoloscore ?? 0).toFixed(2)}</div>
                      <div style={{ fontSize:'0.85em', color:'#666' }}>
                        Last: {(e.lastbestsoloscore ?? 0).toFixed(2)}
                      </div>
                    </>
                  )}
                  {mode==='blindfold' && (
                    <>
                      <div>Best: {(e.bestblindfoldscore ?? 0)}</div>
                      <div style={{ fontSize:'0.85em', color:'#666' }}>
                        Last: {(e.lastbestblindfoldscore ?? 0)}
                      </div>
                    </>
                  )}
                  {mode==='duel' && (
                    <div>Wins: {(e.duelvictories ?? 0)}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination and page indicator */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:16 }}>
          <button
            className="btn btn-back"
            disabled={page===1}
            onClick={()=>setPage(p=>Math.max(p-1,1))}
          >Prev</button>

          <span>Page {page}/{totalPages}</span>

          <button
            className="btn btn-back"
            disabled={page>=totalPages}
            onClick={()=>setPage(p=>p+1)}
          >Next</button>
        </div>

        <button
          className="btn btn-close"
          style={{ marginTop:24, width:'100%' }}
          onClick={()=>navigate('/home')}
        >Close</button>

        <p style={{ marginTop:12, textAlign:'center', color:'#555', fontSize:'0.9em' }}>
          Only registered users appear here—sign up to join!
        </p>
      </div>
    </div>
  )
}
