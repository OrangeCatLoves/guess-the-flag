// src/components/GlobalModals.jsx
import React, { useEffect, useState } from 'react'
import { useSocket } from '../contexts/SocketContext'
import { useLocation, useNavigate } from 'react-router-dom'
import InviteModal  from './InviteModal'

export default function GlobalModals() {
  const { socket }       = useSocket()
  const location         = useLocation()
  const [invitation, setInvitation] = useState(null)
  const navigate         = useNavigate()
  // only allow invites on these two paths
  const canReceive = ['/home', '/leaderboard'].includes(location.pathname)

  useEffect(() => {
    if (!socket) return
    const handler = data => {
      // only store invite if we’re on an allowed page
      if (canReceive) setInvitation(data)
    }
    socket.on('invite-received', handler)
    return () => socket.off('invite-received', handler)
  }, [socket, canReceive])

  // 2) catch the duel-start event and navigate
  useEffect(() => {
    if (!socket) return
    const onStart = ({ sessionId }) => {
    navigate(`/play?mode=duel&session=${sessionId}`)
    }
    socket.on('start-duel', onStart)
    return () => socket.off('start-duel', onStart)
  }, [socket, navigate])

  const handleAccept = () => {
    socket.emit('accept-invite', {
      inviterSocketId: invitation.socketId
    })
    setInvitation(null)
  }
  const handleReject = () => setInvitation(null)

  // render only when we have an invite AND we're on an allowed page
  if (!invitation || !canReceive) return null

  return (
    <InviteModal
      invitation={invitation}
      onAccept={handleAccept}
      onReject={handleReject}
    />
  )
}
