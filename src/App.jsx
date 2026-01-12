import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DuelPlay from './pages/DuelPlay'
import Login from './pages/Login'
import DuelResults from './pages/DuelResults'
import SoloPlay from './pages/SoloPlay'
import SoloResults from './pages/SoloResults'
import Leaderboard from './pages/Leaderboard'
import GlobalModals from './components/GlobalModals'

export default function App() {
  return (
    <>
      <GlobalModals />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/" element={<Login />} />
        <Route path="/play" element={<DuelPlay />} />
        <Route path="/results" element={<DuelResults />} />
        <Route path="/solo" element={<SoloPlay />} />
        <Route path="/solo-results" element={<SoloResults />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </>
  )
}
