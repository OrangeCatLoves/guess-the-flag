import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DuelPlay from './pages/DuelPlay'
import Login from './pages/Login'
import DuelResults from './pages/DuelResults'
import SoloPlay from './pages/SoloPlay'
import SoloResults from './pages/SoloResults'
import SoloBlindfoldfPlay from './pages/SoloBlindfoldfPlay'
import SoloBlindfoldfResults from './pages/SoloBlindfoldfResults'
import Leaderboard from './pages/Leaderboard'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import Contact from './pages/Contact'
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
        <Route path="/solo/classic" element={<SoloPlay />} />
        <Route path="/solo-results" element={<SoloResults />} />
        <Route path="/solo/blindfold" element={<SoloBlindfoldfPlay />} />
        <Route path="/solo/blindfold-results" element={<SoloBlindfoldfResults />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  )
}
