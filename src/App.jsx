import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Play from './pages/Play'
import LoginPage from './pages/LoginPage'
import Results from './pages/Results'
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
        <Route path="/" element={<LoginPage />} />
        <Route path="/play" element={<Play />} />
        <Route path="/results" element={<Results />} />
        <Route path="/solo" element={<SoloPlay />} />
        <Route path="/solo-results" element={<SoloResults />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </>
  )
}
