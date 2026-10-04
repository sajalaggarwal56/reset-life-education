export default function StudentHome() {
  return (
    <main className="student-shell">
      <div className="student-container">

        {/* Header */}
        <header className="student-header">
          <div className="brand">
            <div className="brand-mark">R</div>

            <div>
              <div className="brand-name">Re-Set Life</div>
              <div className="brand-product">Education</div>
            </div>
          </div>

          <button className="profile-button" aria-label="Open profile">
            SA
          </button>
        </header>

        {/* Welcome */}
        <section className="welcome-section">
          <p className="eyebrow">STUDENT SPACE</p>

          <h1>
            Good afternoon,
            <br />
            Sajal.
          </h1>

          <p className="welcome-text">
            How are things going today?
          </p>
        </section>

        {/* Daily check-in */}
        <section className="checkin-card">
          <div>
            <p className="card-eyebrow">TODAY</p>

            <h2>Take a moment for yourself.</h2>

            <p>
              A quick check-in can help you understand how you&apos;re doing
              and what might help today.
            </p>
          </div>

          <button className="primary-button">
            Check in
          </button>
        </section>

        {/* Main areas */}
        <section className="feature-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR SPACE</p>
              <h2>What do you need today?</h2>
            </div>
          </div>

          <div className="feature-grid">

            <button className="feature-card reset-card">
              <span className="feature-label">RE-SET</span>
              <h3>Take care of yourself.</h3>
              <p>
                Reflect, reset, and access support when you need it.
              </p>
              <span className="card-arrow">→</span>
            </button>

            <button className="feature-card speak-card">
              <span className="feature-label">SPEAK UP</span>
              <h3>Something isn&apos;t right?</h3>
              <p>
                Raise a concern safely with privacy built into the process.
              </p>
              <span className="card-arrow">→</span>
            </button>

            <button className="feature-card voice-card">
              <span className="feature-label">STUDENT VOICE</span>
              <h3>Your experience should count.</h3>
              <p>
                Share feedback throughout the year and help shape your campus.
              </p>
              <span className="card-arrow">→</span>
            </button>

            <button className="feature-card loop-card">
              <span className="feature-label">CAMPUS LOOP</span>
              <h3>You shared. We acted.</h3>
              <p>
                See what your institution is working on and what has changed.
              </p>
              <span className="card-arrow">→</span>
            </button>

          </div>
        </section>

        {/* Help */}
        <section className="help-card">
          <div>
            <p className="feature-label">NEED HELP NOW?</p>
            <h2>You don&apos;t have to handle everything alone.</h2>
            <p>
              Find campus support, emergency contacts, and other resources.
            </p>
          </div>

          <button className="secondary-button">
            Get help
          </button>
        </section>

        {/* Privacy reminder */}
        <section className="privacy-note">
          <div className="privacy-icon">✓</div>

          <div>
            <strong>Your space, your privacy.</strong>
            <p>
              Your journal stays private. Your personal wellbeing information
              is not shared with your institution by default.
            </p>
          </div>
        </section>

        <footer className="student-footer">
          <p>Your wellbeing. Your voice. Your campus.</p>
          <p>Re-Set Life Education</p>
        </footer>

      </div>
    </main>
  );
}