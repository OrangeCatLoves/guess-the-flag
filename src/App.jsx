import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Play from './pages/Play'
import LoginPage from './pages/LoginPage'
import Results from './pages/Results'
import SoloPlay from './pages/SoloPlay'
import SoloResults from './pages/SoloResults'

export default function App() {
  return (
    <Routes>
      <Route path="/home" element={<Home />} />
      <Route path="/" element={<LoginPage />} />
      <Route path="/play" element={<Play />} />
      <Route path="/results" element={<Results />} />
      <Route path="/solo" element={<SoloPlay />} />
      <Route path="/solo-results" element={<SoloResults />} />
    </Routes>
  )
}
