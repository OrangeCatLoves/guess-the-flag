// src/components/Footer.jsx
// Global footer component
import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/how-to-play" className="footer-link">How to Play</Link>
          <Link to="/about" className="footer-link">About</Link>
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <Link to="/terms" className="footer-link">Terms of Service</Link>
          <Link to="/contact" className="footer-link">Contact</Link>
        </div>
        <p className="footer-copyright">
          &copy; {currentYear} GuessTheFlag. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
