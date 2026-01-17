import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import DuelPlay from './pages/DuelPlay'
import Login from './pages/Login'
import DuelResults from './pages/DuelResults'
import SoloPlay from './pages/SoloPlay'
import SoloResults from './pages/SoloResults'
import SoloBlindfoldfPlay from './pages/SoloBlindfoldfPlay'
import SoloBlindfoldfResults from './pages/SoloBlindfoldfResults'
import SoloGenrePlay from './pages/SoloGenrePlay'
import SoloGenreResults from './pages/SoloGenreResults'
import Leaderboard from './pages/Leaderboard'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import Contact from './pages/Contact'
import HowToPlay from './pages/HowToPlay'
import About from './pages/About'
import Profile from './pages/Profile'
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

        {/* Legacy solo routes - redirect to new structure */}
        <Route path="/solo" element={<Navigate to="/home" replace />} />
        <Route path="/solo/classic" element={<Navigate to="/solo/countries" replace />} />
        <Route path="/solo-results" element={<SoloResults />} />

        {/* Blindfold mode (special mechanic, not genre-based) - must come before :genre */}
        <Route path="/solo/blindfold" element={<SoloBlindfoldfPlay />} />
        <Route path="/solo/blindfold-results" element={<SoloBlindfoldfResults />} />

        {/* Genre-based solo modes (countries, territories, etc.) */}
        <Route path="/solo/:genre" element={<SoloGenrePlay />} />
        <Route path="/solo/:genre/results" element={<SoloGenreResults />} />

        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/how-to-play" element={<HowToPlay />} />
        <Route path="/about" element={<About />} />
        <Route path="/profile/:username" element={<Profile />} />
      </Routes>
    </>
  )
}
