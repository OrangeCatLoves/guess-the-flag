// src/pages/About.jsx
// About page with information about GuessTheFlag
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="content-card" style={{ maxWidth: '800px', textAlign: 'left', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{ color: '#333', marginBottom: '10px' }}>
            About GuessTheFlag
          </h1>
          <p style={{ color: '#666', fontSize: '18px' }}>
            Learn about the world through flags
          </p>
        </div>

        {/* Mission Section */}
        <section>
          <h2 style={{ color: '#4CAF50', borderBottom: '2px solid #4CAF50', paddingBottom: '8px' }}>
            Our Mission
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            GuessTheFlag was created with a simple goal: to make learning about world geography
            fun and engaging. Flags are more than just pieces of cloth—they represent the history,
            culture, and identity of nations and regions around the world. By learning to recognize
            flags, you gain a deeper appreciation for the diversity and richness of our global community.
          </p>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Whether you're a student preparing for geography exams, a trivia enthusiast looking
            to expand your knowledge, or simply someone curious about the world, GuessTheFlag
            provides an entertaining way to learn and test your flag recognition skills.
          </p>
        </section>

        {/* What We Offer Section */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ color: '#2196f3', borderBottom: '2px solid #2196f3', paddingBottom: '8px' }}>
            What We Offer
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            GuessTheFlag features over <strong>400 unique flags</strong> across multiple categories,
            making it one of the most comprehensive flag quiz games available online. Our game
            includes:
          </p>

          <div style={{ marginTop: '20px' }}>
            <h3 style={{ color: '#333', fontSize: '18px' }}>Extensive Flag Collection</h3>
            <ul style={{ lineHeight: '1.8', color: '#444' }}>
              <li>
                <strong>195 Country Flags:</strong> Every sovereign nation recognized by the
                United Nations, from Afghanistan to Zimbabwe.
              </li>
              <li>
                <strong>48 Territories & Dependencies:</strong> Overseas territories, autonomous
                regions, and special administrative areas including Puerto Rico, Hong Kong,
                Greenland, and more.
              </li>
              <li>
                <strong>47 Japanese Prefectures:</strong> The unique emblems of all Japanese
                prefectures, from Hokkaido in the north to Okinawa in the south.
              </li>
              <li>
                <strong>50 US State Flags:</strong> The distinctive flags of all American states,
                each with its own history and symbolism.
              </li>
              <li>
                <strong>86 European Regional Flags:</strong> Regional flags from the United Kingdom,
                Germany, France, Spain, Italy, Portugal, Nordic countries, Belgium, and Switzerland.
              </li>
            </ul>
          </div>

          <div style={{ marginTop: '20px' }}>
            <h3 style={{ color: '#333', fontSize: '18px' }}>Multiple Game Modes</h3>
            <p style={{ lineHeight: '1.7', color: '#444' }}>
              We offer different ways to play, each designed to challenge different skills:
            </p>
            <ul style={{ lineHeight: '1.8', color: '#444' }}>
              <li>
                <strong>Solo Mode:</strong> Race against the clock to identify as many flags
                as possible. Time limits vary by category (30 seconds to 3 minutes). Build
                streaks for bonus points and use hints when stuck.
              </li>
              <li>
                <strong>Blindfold Mode:</strong> A unique challenge where flags start completely
                hidden. Each wrong guess reveals a portion of the flag—can you identify it with
                minimal clues?
              </li>
              <li>
                <strong>Duel Mode:</strong> Challenge friends or other online players to real-time
                battles. Both players see the same flags and compete for the highest score across
                5 rounds.
              </li>
            </ul>
          </div>
        </section>

        {/* Educational Value Section */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ color: '#ff9800', borderBottom: '2px solid #ff9800', paddingBottom: '8px' }}>
            Educational Value
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Flag recognition is more than just a fun trivia skill—it has real educational benefits:
          </p>
          <ul style={{ lineHeight: '1.8', color: '#444' }}>
            <li>
              <strong>Geography Knowledge:</strong> Learning flags naturally leads to learning
              about countries, their locations, capitals, and relationships with neighboring nations.
            </li>
            <li>
              <strong>Cultural Awareness:</strong> Many flags contain symbols that represent
              important cultural, historical, or religious elements of a nation or region.
            </li>
            <li>
              <strong>Pattern Recognition:</strong> Identifying flags improves visual memory
              and pattern recognition skills that are useful in many areas of life.
            </li>
            <li>
              <strong>Historical Context:</strong> Flags often change with political events.
              Learning current flags provides insight into modern geopolitics and history.
            </li>
          </ul>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Teachers and educators are welcome to use GuessTheFlag as a supplementary tool for
            geography education. The competitive elements make learning engaging, while the
            variety of categories allows for focused study on specific regions.
          </p>
        </section>

        {/* How It Works Section */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ color: '#9c27b0', borderBottom: '2px solid #9c27b0', paddingBottom: '8px' }}>
            How It Works
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            GuessTheFlag is completely free to play and works directly in your web browser—no
            downloads or installations required. Simply create an account (or play as a guest)
            and start guessing!
          </p>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            The game accepts multiple valid answers for each flag, including common alternative
            spellings and local language names. For example, "Germany" and "Deutschland" are both
            accepted, as are "Japan" and "Nihon."
          </p>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Your scores are saved to your account and displayed on our global leaderboard. Compete
            with players from around the world and see how your flag knowledge stacks up!
          </p>
        </section>

        {/* Ad: between the content and the contact section, away from the buttons */}
        <AdPlaceholder id="about-ad" variant="content" />

        {/* Contact Section */}
        <section style={{ marginTop: '30px' }}>
          <h2 style={{ color: '#e91e63', borderBottom: '2px solid #e91e63', paddingBottom: '8px' }}>
            Get In Touch
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            We're always looking to improve GuessTheFlag and welcome feedback from our players.
            If you have suggestions for new features, find any errors in our flag data, or just
            want to say hello, please don't hesitate to reach out.
          </p>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Visit our <a href="/contact" style={{ color: '#1976d2' }}>Contact page</a> to get
            in touch with us. We read every message and appreciate your input!
          </p>
        </section>

        {/* Call to Action */}
        <div style={{
          textAlign: 'center',
          marginTop: '40px',
          padding: '30px',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <h3 style={{ color: '#333', marginBottom: '15px' }}>Ready to Start?</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Put your flag knowledge to the test and see how many you can identify!
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn"
              style={{ background: '#4CAF50' }}
              onClick={() => navigate('/home')}
            >
              Play Now
            </button>
            <button
              className="btn"
              style={{ background: '#9c27b0' }}
              onClick={() => navigate('/how-to-play')}
            >
              How to Play
            </button>
          </div>
        </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
