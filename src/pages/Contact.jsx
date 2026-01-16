// src/pages/Contact.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

export default function Contact() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="content-card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '1.5rem' }}>Contact Us</h1>

        <section style={{ marginBottom: '2rem' }}>
          <h2>About GuessTheFlag</h2>
          <p style={{ textAlign: 'left' }}>
            GuessTheFlag is a fun, educational game that challenges players to identify
            flags from countries around the world. Test your knowledge in solo mode,
            compete with friends in real-time duels, or try the challenging blindfold mode!
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2>Get in Touch</h2>
          <p>
            Have questions, feedback, or found a bug? We'd love to hear from you!
          </p>

          <div style={{
            marginTop: '1.5rem',
            padding: '1.5rem',
            background: 'rgba(33, 150, 243, 0.1)',
            borderRadius: '0.5rem'
          }}>
            <p style={{ margin: '0 0 0.5rem 0', fontWeight: 'bold' }}>Email</p>
            <p style={{ margin: 0 }}>
              <a href="mailto:weibin265@gmail.com" style={{ color: '#1976d2' }}>
                weibin265@gmail.com
              </a>
            </p>
          </div>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2>Response Time</h2>
          <p>
            We typically respond to inquiries within 48 hours. Please check your spam
            folder if you don't receive a response.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2>Report Issues</h2>
          <p style={{ textAlign: 'left' }}>
            If you encounter technical issues, please include the following in your email:
          </p>
          <ul style={{ textAlign: 'left' }}>
            <li>Description of the problem</li>
            <li>What you were doing when it occurred</li>
            <li>Your browser and device type</li>
            <li>Any error messages you saw</li>
          </ul>
        </section>

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="contact-ad" />

        </div>
      </main>
      <Footer />
    </div>
  )
}
