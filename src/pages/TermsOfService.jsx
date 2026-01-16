// src/pages/TermsOfService.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

export default function TermsOfService() {
  const navigate = useNavigate()
  const lastUpdated = 'January 2026'

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="content-card" style={{ textAlign: 'left', maxWidth: '700px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '0.5rem' }}>Terms of Service</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
          Last updated: {lastUpdated}
        </p>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using GuessTheFlag ("the Service"), you agree to be bound by these
            Terms of Service. If you do not agree to these terms, please do not use the Service.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>2. Description of Service</h2>
          <p>
            GuessTheFlag is an online flag guessing game that allows users to test their
            knowledge of world flags through solo and multiplayer game modes. The Service
            is provided free of charge and supported by advertising.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>3. User Accounts</h2>
          <p>
            To access certain features, you may create an account. You are responsible for:
          </p>
          <ul>
            <li>Maintaining the confidentiality of your password</li>
            <li>All activities that occur under your account</li>
            <li>Notifying us immediately of any unauthorized use</li>
          </ul>
          <p>
            You may also play as a guest without creating an account. Guest sessions are
            temporary and scores are not saved to the leaderboard.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>4. User Conduct</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Service for any unlawful purpose</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Use bots, scripts, or automated tools to play the game</li>
            <li>Exploit bugs or glitches to gain unfair advantages</li>
            <li>Harass, abuse, or harm other users</li>
            <li>Impersonate others or create misleading accounts</li>
            <li>Interfere with or disrupt the Service</li>
          </ul>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>5. Fair Play</h2>
          <p>
            GuessTheFlag is designed for fair competition. Users who are found to be cheating,
            using external tools to identify flags, or manipulating scores may have their
            accounts suspended or terminated and their scores removed from leaderboards.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>6. Intellectual Property</h2>
          <p>
            The Service, including its design, features, and content (excluding flag images
            which are in the public domain), is owned by GuessTheFlag. You may not copy,
            modify, distribute, or create derivative works without our permission.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>7. Third-Party Advertising</h2>
          <p>
            The Service displays advertisements from third-party advertising networks.
            These advertisers may use cookies and similar technologies as described in
            our Privacy Policy. We are not responsible for the content of third-party
            advertisements.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>8. Disclaimer of Warranties</h2>
          <p>
            The Service is provided "as is" without warranties of any kind. We do not
            guarantee that the Service will be uninterrupted, secure, or error-free.
            Your use of the Service is at your own risk.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>9. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, GuessTheFlag shall not be liable for
            any indirect, incidental, special, or consequential damages arising from your
            use of the Service.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>10. Account Termination</h2>
          <p>
            We reserve the right to suspend or terminate your account at any time for
            violations of these Terms or for any other reason at our discretion. You may
            also delete your account at any time by contacting us.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>11. Changes to Terms</h2>
          <p>
            We may update these Terms from time to time. Continued use of the Service after
            changes constitutes acceptance of the new Terms. We encourage you to review
            these Terms periodically.
          </p>
        </section>

        <section style={{ marginBottom: '1.5rem' }}>
          <h2>12. Contact</h2>
          <p>
            If you have questions about these Terms, please contact us at:{' '}
            <strong>weibin265@gmail.com</strong>
          </p>
        </section>

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="terms-ad" />

        </div>
      </main>
      <Footer />
    </div>
  )
}
