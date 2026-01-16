// src/pages/HowToPlay.jsx
// Comprehensive guide with visual annotations for all game modes
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import AdPlaceholder from '../components/AdPlaceholder'

// Annotation marker component - numbered circle
function Marker({ number, top, left }) {
  return (
    <div style={{
      position: 'absolute',
      top,
      left,
      width: '28px',
      height: '28px',
      borderRadius: '50%',
      background: '#e53935',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      fontSize: '14px',
      border: '2px solid #fff',
      boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      zIndex: 10
    }}>
      {number}
    </div>
  )
}

// Callout explanation component
function Callout({ number, title, children }) {
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      marginBottom: '16px',
      alignItems: 'flex-start'
    }}>
      <div style={{
        minWidth: '28px',
        height: '28px',
        borderRadius: '50%',
        background: '#e53935',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        fontSize: '14px'
      }}>
        {number}
      </div>
      <div>
        <strong style={{ color: '#333' }}>{title}</strong>
        <p style={{ margin: '4px 0 0', color: '#555', lineHeight: '1.5' }}>{children}</p>
      </div>
    </div>
  )
}

// Screenshot placeholder with annotation markers
function ScreenshotPlaceholder({ id, title, markers = [], height = '300px' }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      maxWidth: '600px',
      height,
      background: 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
      border: '2px dashed #bbb',
      borderRadius: '8px',
      margin: '20px auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#888',
      fontSize: '14px'
    }}>
      {/* Placeholder text - remove when adding actual screenshot */}
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <div style={{ fontSize: '40px', marginBottom: '10px' }}>📸</div>
        <div>Screenshot: {title}</div>
        <div style={{ fontSize: '12px', marginTop: '5px' }}>Image ID: {id}</div>
      </div>

      {/* Annotation markers */}
      {markers.map((marker, idx) => (
        <Marker key={idx} number={marker.number} top={marker.top} left={marker.left} />
      ))}
    </div>
  )
}

// Section divider
function SectionDivider() {
  return <hr style={{ border: 'none', borderTop: '1px solid #e0e0e0', margin: '40px 0' }} />
}

export default function HowToPlay() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <Header />
      <main className="page-content">
        <div className="content-card" style={{ maxWidth: '800px', textAlign: 'left', margin: '0 auto' }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <h1 style={{ color: '#333', marginBottom: '10px' }}>How to Play GuessTheFlag</h1>
          <p style={{ color: '#666', fontSize: '18px' }}>
            Master the art of flag recognition with our comprehensive guide
          </p>
        </div>

        {/* Table of Contents */}
        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}>
          <h3 style={{ marginTop: 0, color: '#333' }}>Quick Navigation</h3>
          <ul style={{ columns: 2, columnGap: '20px', margin: 0, paddingLeft: '20px' }}>
            <li><a href="#overview" style={{ color: '#1976d2' }}>Game Overview</a></li>
            <li><a href="#solo-mode" style={{ color: '#1976d2' }}>Solo Mode</a></li>
            <li><a href="#blindfold-mode" style={{ color: '#1976d2' }}>Blindfold Mode</a></li>
            <li><a href="#duel-mode" style={{ color: '#1976d2' }}>Duel Mode</a></li>
            <li><a href="#scoring" style={{ color: '#1976d2' }}>Scoring System</a></li>
            <li><a href="#tips" style={{ color: '#1976d2' }}>Pro Tips</a></li>
          </ul>
        </div>

        {/* Overview Section */}
        <section id="overview">
          <h2 style={{ color: '#4CAF50', borderBottom: '2px solid #4CAF50', paddingBottom: '8px' }}>
            Game Overview
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            GuessTheFlag is an educational flag quiz game designed to test and improve your knowledge
            of flags from around the world. Whether you're a geography student, a trivia enthusiast,
            or simply curious about world flags, GuessTheFlag offers multiple game modes to challenge
            players of all skill levels.
          </p>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            The game features over <strong>400 unique flags</strong> across six different categories,
            including country flags, territories, Japanese prefectures, US state flags, and European
            regional flags. Each mode offers a unique challenge with its own scoring mechanics and
            time constraints.
          </p>
        </section>

        <SectionDivider />

        {/* Solo Mode Section */}
        <section id="solo-mode">
          <h2 style={{ color: '#4CAF50', borderBottom: '2px solid #4CAF50', paddingBottom: '8px' }}>
            Solo Mode
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            In Solo Mode, you race against the clock to identify as many flags as possible.
            Time limits vary by category: <strong>3 minutes</strong> for Country Flags,{' '}
            <strong>45 seconds</strong> for European Regional, and <strong>30 seconds</strong> for
            Territories, US States, and Japanese Prefectures. Flags appear one at a time, and you
            must type the correct name to score points. Build streaks for bonus multipliers!
          </p>

          <h3 style={{ color: '#333', marginTop: '25px' }}>The Solo Game Interface</h3>

          <ScreenshotPlaceholder
            id="solo-gameplay"
            title="Solo Mode Gameplay Screen"
            height="350px"
            markers={[
              { number: 1, top: '5%', left: '85%' },
              { number: 2, top: '25%', left: '50%' },
              { number: 3, top: '55%', left: '50%' },
              { number: 4, top: '75%', left: '30%' },
              { number: 5, top: '75%', left: '70%' },
              { number: 6, top: '90%', left: '50%' }
            ]}
          />

          <div style={{ marginTop: '20px' }}>
            <Callout number={1} title="Timer">
              Shows your remaining time. You start with 180 seconds. When it reaches zero, the game
              ends and your final score is calculated. Keep an eye on this to pace yourself.
            </Callout>
            <Callout number={2} title="Flag Display">
              The current flag you need to identify. Study it carefully and look for distinctive
              features like colors, symbols, or patterns that can help you recognize it.
            </Callout>
            <Callout number={3} title="Answer Input">
              Type your answer here. The game accepts common variations and alternative spellings.
              Press Enter or click Submit to check your answer.
            </Callout>
            <Callout number={4} title="Hint Button">
              Stuck on a flag? Click this to reveal letters from the answer. You can use up to 3
              hints per flag, but each hint costs points. Use them wisely!
            </Callout>
            <Callout number={5} title="Skip Button">
              If you're completely stuck, you can skip to the next flag. Skipping costs points
              and resets your streak, so try to avoid it when possible.
            </Callout>
            <Callout number={6} title="Score & Streak Display">
              Your current score and streak multiplier. The streak increases with each correct
              answer and resets when you skip or guess wrong.
            </Callout>
          </div>

          <h3 style={{ color: '#333', marginTop: '30px' }}>Available Flag Categories</h3>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Solo Mode offers six different flag categories, each with its own unique challenge:
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '15px',
            marginTop: '15px'
          }}>
            {[
              { name: 'Country Flags', count: 195, desc: 'All sovereign nations recognized by the UN' },
              { name: 'Territories', count: 55, desc: 'Dependencies, overseas territories, and special regions' },
              { name: 'Japanese Prefectures', count: 47, desc: 'All prefectures of Japan with unique emblems' },
              { name: 'US State Flags', count: 50, desc: 'Flags of all American states' },
              { name: 'European Regional', count: 86, desc: 'Regional flags from 9 European countries' },
              { name: 'Blindfold Mode', count: 195, desc: 'Special challenge mode (see below)' }
            ].map((cat, idx) => (
              <div key={idx} style={{
                padding: '15px',
                background: '#f8f9fa',
                borderRadius: '8px',
                borderLeft: '4px solid #4CAF50'
              }}>
                <strong style={{ color: '#333' }}>{cat.name}</strong>
                <span style={{
                  background: '#4CAF50',
                  color: '#fff',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  marginLeft: '8px'
                }}>{cat.count}</span>
                <p style={{ margin: '8px 0 0', fontSize: '14px', color: '#666' }}>{cat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Blindfold Mode Section */}
        <section id="blindfold-mode">
          <h2 style={{ color: '#ff9800', borderBottom: '2px solid #ff9800', paddingBottom: '8px' }}>
            Blindfold Mode
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Blindfold Mode is our most challenging game type. The flag starts <strong>completely
            hidden</strong> behind a 4x2 grid of panels. Your goal is to identify the flag with
            as few reveals as possible. Each wrong guess reveals one panel, giving you more
            information but reducing your potential score.
          </p>

          <h3 style={{ color: '#333', marginTop: '25px' }}>The Blindfold Interface</h3>

          <ScreenshotPlaceholder
            id="blindfold-gameplay"
            title="Blindfold Mode - Partially Revealed Flag"
            height="350px"
            markers={[
              { number: 1, top: '30%', left: '30%' },
              { number: 2, top: '30%', left: '70%' },
              { number: 3, top: '85%', left: '50%' }
            ]}
          />

          <div style={{ marginTop: '20px' }}>
            <Callout number={1} title="Hidden Panels">
              Gray panels covering portions of the flag. Each panel hides 1/8th of the image.
              The fewer panels revealed when you guess correctly, the more points you earn.
            </Callout>
            <Callout number={2} title="Revealed Sections">
              When you guess wrong, a random hidden panel is removed, revealing part of the flag.
              Use these revealed sections to identify colors, patterns, or symbols.
            </Callout>
            <Callout number={3} title="Guess History">
              Your previous wrong guesses are displayed here. This helps you avoid repeating
              the same incorrect answer and track your thought process.
            </Callout>
          </div>

          <h3 style={{ color: '#333', marginTop: '30px' }}>Blindfold Scoring</h3>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            The scoring in Blindfold Mode rewards bold, accurate guesses:
          </p>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '15px',
            fontSize: '14px'
          }}>
            <thead>
              <tr style={{ background: '#ff9800', color: '#fff' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Panels Revealed</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Base Points</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Difficulty</th>
              </tr>
            </thead>
            <tbody>
              {[
                { panels: '0 (Blind Guess)', points: 1500, diff: 'Legendary' },
                { panels: '1', points: 800, diff: 'Expert' },
                { panels: '2', points: 500, diff: 'Hard' },
                { panels: '3', points: 350, diff: 'Medium' },
                { panels: '4', points: 250, diff: 'Medium' },
                { panels: '5', points: 175, diff: 'Easy' },
                { panels: '6', points: 125, diff: 'Easy' },
                { panels: '7', points: 75, diff: 'Very Easy' },
                { panels: '8 (Fully Revealed)', points: 25, diff: 'Trivial' }
              ].map((row, idx) => (
                <tr key={idx} style={{ background: idx % 2 === 0 ? '#fff' : '#f8f9fa' }}>
                  <td style={{ padding: '10px', borderBottom: '1px solid #e0e0e0' }}>{row.panels}</td>
                  <td style={{ padding: '10px', borderBottom: '1px solid #e0e0e0', textAlign: 'right', fontWeight: 'bold' }}>{row.points}</td>
                  <td style={{ padding: '10px', borderBottom: '1px solid #e0e0e0' }}>{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <SectionDivider />

        {/* Duel Mode Section */}
        <section id="duel-mode">
          <h2 style={{ color: '#2196f3', borderBottom: '2px solid #2196f3', paddingBottom: '8px' }}>
            Duel Mode
          </h2>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Duel Mode lets you challenge another player to a real-time head-to-head battle.
            Both players see the <strong>same flags simultaneously</strong> and compete across
            5 rounds of 25 seconds each. The player with the highest total score wins!
          </p>

          <h3 style={{ color: '#333', marginTop: '25px' }}>Starting a Duel</h3>

          <ScreenshotPlaceholder
            id="duel-invite"
            title="Duel Mode - Opponent Selection"
            height="280px"
            markers={[
              { number: 1, top: '20%', left: '50%' },
              { number: 2, top: '60%', left: '50%' }
            ]}
          />

          <div style={{ marginTop: '20px' }}>
            <Callout number={1} title="Online Players List">
              Shows all players currently online and available for a duel. You can see their
              username and duel victory count to gauge their skill level.
            </Callout>
            <Callout number={2} title="Challenge Button">
              Select a player and click to send them a duel invitation. They'll receive a
              notification and can accept or decline your challenge.
            </Callout>
          </div>

          <h3 style={{ color: '#333', marginTop: '30px' }}>The Duel Game Interface</h3>

          <ScreenshotPlaceholder
            id="duel-gameplay"
            title="Duel Mode Gameplay"
            height="350px"
            markers={[
              { number: 1, top: '5%', left: '15%' },
              { number: 2, top: '5%', left: '85%' },
              { number: 3, top: '5%', left: '50%' },
              { number: 4, top: '45%', left: '50%' }
            ]}
          />

          <div style={{ marginTop: '20px' }}>
            <Callout number={1} title="Your Score">
              Your current total score across all completed rounds. Updates in real-time as
              you answer correctly.
            </Callout>
            <Callout number={2} title="Opponent's Score">
              Your opponent's current score. Watch this to know if you're ahead or need to
              catch up. A checkmark appears when they've answered the current round.
            </Callout>
            <Callout number={3} title="Round & Timer">
              Shows the current round (1-5) and remaining time (25 seconds per round). When
              both players answer correctly, the round ends early and moves to the next flag.
            </Callout>
            <Callout number={4} title="Hint System">
              In Duel Mode, hints have significant point penalties: 150 points for the first
              hint, 300 for the second, and 750 for the third. Use them only when absolutely
              necessary!
            </Callout>
          </div>
        </section>

        <SectionDivider />

        {/* Scoring Section */}
        <section id="scoring">
          <h2 style={{ color: '#9c27b0', borderBottom: '2px solid #9c27b0', paddingBottom: '8px' }}>
            Scoring System
          </h2>

          <h3 style={{ color: '#333', marginTop: '20px' }}>Solo Mode Scoring</h3>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            In Solo Mode, your score is calculated using this formula:
          </p>
          <div style={{
            background: '#f3e5f5',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            margin: '15px 0',
            fontFamily: 'monospace',
            fontSize: '18px'
          }}>
            <strong>Points = 500 (base) × Streak Multiplier</strong>
          </div>

          <p style={{ lineHeight: '1.7', color: '#444' }}>
            The <strong>streak multiplier</strong> starts at 1.0x and increases by 0.1 with each
            consecutive correct answer, up to a maximum of 2.0x. This means:
          </p>
          <ul style={{ lineHeight: '1.8', color: '#444' }}>
            <li>First correct answer: 500 × 1.0 = <strong>500 points</strong></li>
            <li>Second consecutive: 500 × 1.1 = <strong>550 points</strong></li>
            <li>Third consecutive: 500 × 1.2 = <strong>600 points</strong></li>
            <li>After 10+ consecutive: 500 × 2.0 = <strong>1000 points</strong> (maximum)</li>
          </ul>

          <h3 style={{ color: '#333', marginTop: '25px' }}>Hint Costs</h3>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Hints reveal random letters from the answer. Each hint costs points:
          </p>
          <ul style={{ lineHeight: '1.8', color: '#444' }}>
            <li>First hint: <strong>-50 points</strong></li>
            <li>Second hint: <strong>-100 points</strong></li>
            <li>Third hint: <strong>-200 points</strong></li>
          </ul>

          <h3 style={{ color: '#333', marginTop: '25px' }}>Duel Mode Scoring</h3>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            Duel scoring rewards both accuracy and speed:
          </p>
          <div style={{
            background: '#e3f2fd',
            padding: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            margin: '15px 0',
            fontFamily: 'monospace',
            fontSize: '16px'
          }}>
            <strong>Points = (1500 - Hint Penalty) × (Time Remaining / 25)</strong>
          </div>
          <p style={{ lineHeight: '1.7', color: '#444' }}>
            For example, if you answer correctly with 20 seconds remaining and no hints used:
            <br />
            <code style={{ background: '#f5f5f5', padding: '2px 6px', borderRadius: '4px' }}>
              (1500 - 0) × (20/25) = 1500 × 0.8 = 1200 points
            </code>
          </p>
        </section>

        <SectionDivider />

        {/* Tips Section */}
        <section id="tips">
          <h2 style={{ color: '#e91e63', borderBottom: '2px solid #e91e63', paddingBottom: '8px' }}>
            Pro Tips for High Scores
          </h2>

          <div style={{ marginTop: '20px' }}>
            <h3 style={{ color: '#333' }}>General Tips</h3>
            <ul style={{ lineHeight: '1.8', color: '#444' }}>
              <li>
                <strong>Learn flag patterns:</strong> Many flags share common elements. Nordic
                countries use the Nordic cross, Arab nations often feature pan-Arab colors
                (red, white, black, green), and African nations frequently use pan-African
                colors (red, yellow, green).
              </li>
              <li>
                <strong>Focus on unique features:</strong> Look for distinctive symbols like
                Japan's red circle, Canada's maple leaf, or Brazil's starry globe.
              </li>
              <li>
                <strong>Practice regularly:</strong> Flag recognition improves with repetition.
                Play daily to build your visual memory.
              </li>
            </ul>

            <h3 style={{ color: '#333', marginTop: '25px' }}>Blindfold Mode Strategy</h3>
            <ul style={{ lineHeight: '1.8', color: '#444' }}>
              <li>
                <strong>Start with educated guesses:</strong> If you see a hint of red and
                white, try common flags like Japan, Canada, or Poland before random guessing.
              </li>
              <li>
                <strong>Use color combinations:</strong> Certain color combinations are rare.
                Purple appears in only a few flags (like Nicaragua), making it a strong identifier.
              </li>
              <li>
                <strong>Risk vs. reward:</strong> Going for a blind guess (1500 points) is
                tempting, but consistently scoring 500-800 points is often more effective.
              </li>
            </ul>

            <h3 style={{ color: '#333', marginTop: '25px' }}>Duel Mode Strategy</h3>
            <ul style={{ lineHeight: '1.8', color: '#444' }}>
              <li>
                <strong>Speed matters most:</strong> In duels, answering quickly is crucial.
                A fast correct answer beats a slow one significantly.
              </li>
              <li>
                <strong>Avoid hints if possible:</strong> The hint penalties in duel mode are
                steep. It's often better to take a zero on one round than to use multiple hints.
              </li>
              <li>
                <strong>Stay calm under pressure:</strong> Your opponent's progress can be
                distracting. Focus on the flag, not the scoreboard.
              </li>
            </ul>
          </div>
        </section>

        <SectionDivider />

        {/* Ad Zone */}
        <AdPlaceholder size="leaderboard" id="how-to-play-ad" />

        {/* Call to Action */}
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <h3 style={{ color: '#333' }}>Ready to Test Your Knowledge?</h3>
          <p style={{ color: '#666', marginBottom: '20px' }}>
            Now that you know how to play, it's time to put your skills to the test!
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              className="btn"
              style={{ background: '#4CAF50' }}
              onClick={() => navigate('/home')}
            >
              Start Playing
            </button>
            <button
              className="btn"
              style={{ background: '#2196f3' }}
              onClick={() => navigate('/leaderboard')}
            >
              View Leaderboard
            </button>
          </div>
        </div>

        </div>
      </main>
      <Footer />
    </div>
  )
}
