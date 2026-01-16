// src/pages/PrivacyPolicy.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

export default function PrivacyPolicy() {
  const navigate = useNavigate()
  const lastUpdated = 'January 2026'

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="content-card" style={{ textAlign: 'left', maxWidth: '700px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Privacy Policy</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
          Last updated: {lastUpdated}
        </p>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Introduction</h2>
          <p>
            Welcome to GuessTheFlag ("we," "our," or "us"). We respect your privacy and are
            committed to protecting your personal data. This Privacy Policy explains how we
            collect, use, and safeguard your information when you use our website at
            guesstheflag.net (the "Service").
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Information We Collect</h2>
          <h3>Account Information</h3>
          <p>When you create an account, we collect:</p>
          <ul>
            <li>Username</li>
            <li>Email address</li>
            <li>Password (stored securely using encryption)</li>
          </ul>

          <h3>Game Data</h3>
          <p>We automatically collect:</p>
          <ul>
            <li>Game scores and statistics</li>
            <li>Leaderboard rankings</li>
          </ul>

          <h3>Guest Users</h3>
          <p>
            If you play as a guest, we do not collect personal information. A temporary
            session is created that expires after your visit.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Cookies and Tracking Technologies</h2>
          <p>We use cookies and similar technologies for:</p>
          <ul>
            <li><strong>Essential cookies:</strong> To keep you logged in and remember your session</li>
            <li><strong>Advertising cookies:</strong> Third-party advertising partners may use cookies to serve personalized ads</li>
          </ul>

          <h3>Third-Party Advertising</h3>
          <p>
            We use third-party advertising companies to serve ads when you visit our website.
            These companies may use cookies to serve ads based on your prior visits to our
            website or other websites. You can opt out of personalized advertising by visiting:
          </p>
          <ul>
            <li><a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a></li>
            <li><a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">Digital Advertising Alliance opt-out</a></li>
          </ul>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Provide and maintain the Service</li>
            <li>Track your game progress and display on leaderboards</li>
            <li>Communicate with you about your account</li>
            <li>Improve our Service</li>
          </ul>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Data Sharing</h2>
          <p>
            We do not sell your personal information. We may share data with:
          </p>
          <ul>
            <li><strong>Advertising partners:</strong> Anonymized data for serving relevant ads</li>
            <li><strong>Legal requirements:</strong> If required by law or to protect our rights</li>
          </ul>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Data Security</h2>
          <p>
            We implement appropriate security measures to protect your data, including
            encrypted passwords and secure connections. However, no method of transmission
            over the Internet is 100% secure.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Your Rights</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Access your personal data</li>
            <li>Request deletion of your account and data</li>
            <li>Opt out of personalized advertising</li>
          </ul>
          <p>
            To exercise these rights, please contact us using the information below.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Children's Privacy</h2>
          <p>
            Our Service is not intended for children under 13. We do not knowingly collect
            personal information from children under 13. If you believe we have collected
            such information, please contact us.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any
            changes by posting the new policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:{' '}
            <strong>weibin265@gmail.com</strong>
          </p>
        </section>

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="privacy-ad" />

        </div>
      </main>
      <Footer />
    </div>
  )
}
