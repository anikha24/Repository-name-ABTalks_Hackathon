import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <main className="landing-page">
      <section className="hero">

        <div className="brand">
          <span className="brand-dot"></span>
          ABTalks
        </div>

        <div className="hero-badge">
          60 DAYS · BUILD EVERY DAY
        </div>

        <h1>
          Don't just learn.
          <span> Build in public.</span>
        </h1>

        <p className="hero-description">
          A 60-day coding challenge for Indian college students
          who want to build real skills, stay consistent, and get
          noticed by recruiters.
        </p>

        <div className="hero-actions">
          <Link to="/dashboard" className="primary-button">
            Start the challenge →
          </Link>

          <div className="trust-row">
            <span>✓ GitHub proof</span>
            <span>✓ LinkedIn visibility</span>
          </div>
        </div>

      </section>

      <section className="challenge-card">

        <div className="card-label">
          HOW IT WORKS
        </div>

        <div className="steps">

          <div className="step">
            <div className="step-number">01</div>
            <div>
              <h3>Pick a track</h3>
              <p>Choose what you want to build.</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">02</div>
            <div>
              <h3>Build every day</h3>
              <p>Complete one practical task.</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">03</div>
            <div>
              <h3>Show your work</h3>
              <p>Submit GitHub + LinkedIn proof.</p>
            </div>
          </div>

        </div>

      </section>

      <section className="stats-section">

        <div>
          <strong>60</strong>
          <span>days</span>
        </div>

        <div>
          <strong>1</strong>
          <span>build / day</span>
        </div>

        <div>
          <strong>2</strong>
          <span>proofs / day</span>
        </div>

      </section>

    </main>
  );
}

export default LandingPage;