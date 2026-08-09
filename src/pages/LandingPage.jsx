import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import PageReveal from "../components/PageReveal";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <PageReveal>
      <main className="landing-page">
        {/* NAVBAR */}

        <header className="landing-nav">
          <div className="container nav-inner">
            <button
              className="brand"
              onClick={() => navigate("/")}
              aria-label="ABTalks home"
            >
              <span className="brand-mark">A</span>

              <span>
                AB<span>Talks</span>
              </span>
            </button>

            <nav className="desktop-nav">
              <a href="#how-it-works">How it works</a>
              <a href="#benefits">Why ABTalks</a>
              <a href="#challenge">Challenge</a>
            </nav>

            <Button to="/dashboard" variant="nav">
              Enter challenge
            </Button>
          </div>
        </header>

        {/* HERO */}

        <section className="hero">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="container hero-grid">
            <div className="hero-content animate-up">
              <div className="eyebrow">
                <span className="live-dot" />
                Built for ambitious students
              </div>

              <h1>
                Build something.
                <br />
                <span>Every single day.</span>
              </h1>

              <p className="hero-description">
                A focused 60-day coding challenge that turns daily
                practice into real projects, public proof and career
                momentum.
              </p>

              <div className="hero-actions">
                <Button to="/dashboard">
                  Start the 60-day challenge
                  <span>→</span>
                </Button>

                <a href="#how-it-works" className="secondary-link">
                  See how it works
                  <span>↓</span>
                </a>
              </div>

              <div className="hero-trust">
                <div className="avatar-stack">
                  <span>A</span>
                  <span>R</span>
                  <span>S</span>
                  <span>+</span>
                </div>

                <div>
                  <strong>Students are building.</strong>
                  <p>One commit at a time.</p>
                </div>
              </div>
            </div>

            {/* VISUAL */}

            <div className="hero-visual float">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />

              <div className="challenge-preview">
                <div className="preview-header">
                  <div>
                    <span>YOUR CHALLENGE</span>
                    <strong>60 DAYS</strong>
                  </div>

                  <span className="preview-menu">•••</span>
                </div>

                <div className="preview-progress">
                  <div className="preview-progress-top">
                    <span>Day 12 of 60</span>
                    <strong>20%</strong>
                  </div>

                  <div className="preview-track">
                    <div />
                  </div>
                </div>

                <div className="preview-streak">
                  <div className="fire">🔥</div>

                  <div>
                    <strong>12 day streak</strong>
                    <span>You're on fire!</span>
                  </div>
                </div>

                <div className="preview-task">
                  <div className="task-number">12</div>

                  <div>
                    <span>TODAY'S MISSION</span>
                    <strong>Build a Hero Section</strong>
                  </div>

                  <span className="task-arrow">→</span>
                </div>

                <div className="preview-proof">
                  <div>✓ GitHub</div>
                  <div>✓ LinkedIn</div>
                  <div>✓ Shipped</div>
                </div>
              </div>

              <div className="floating-badge badge-one">
                <span>🔥</span>
                12 day streak
              </div>

              <div className="floating-badge badge-two">
                <span>✓</span>
                Proof submitted
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}

        <section className="trust-strip">
          <div className="container trust-grid">
            <div>
              <strong>60</strong>
              <span>days of building</span>
            </div>

            <div>
              <strong>1</strong>
              <span>ship every day</span>
            </div>

            <div>
              <strong>2</strong>
              <span>proof points daily</span>
            </div>

            <div>
              <strong>∞</strong>
              <span>career momentum</span>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}

        <section id="how-it-works" className="landing-section">
          <div className="container">
            <div className="section-intro">
              <span className="section-kicker">HOW IT WORKS</span>

              <h2>
                Small daily actions.
                <br />
                <span>Visible results.</span>
              </h2>

              <p>
                ABTalks turns consistency into something you can
                actually show recruiters.
              </p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <span className="step-number">01</span>
                <div className="step-icon">🎯</div>
                <h3>Pick your track</h3>
                <p>
                  Choose a path and commit to showing up for the next
                  60 days.
                </p>
              </div>

              <div className="step-card featured">
                <span className="step-number">02</span>
                <div className="step-icon">⚡</div>
                <h3>Build every day</h3>
                <p>
                  Complete a focused challenge designed to create
                  something real.
                </p>
              </div>

              <div className="step-card">
                <span className="step-number">03</span>
                <div className="step-icon">🚀</div>
                <h3>Show your proof</h3>
                <p>
                  Share your GitHub commit and LinkedIn post to build
                  public credibility.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BENEFITS */}

        <section id="benefits" className="benefits-section">
          <div className="container benefits-grid">
            <div>
              <span className="section-kicker">WHY ABTALKS</span>

              <h2>
                Don't just learn.
                <br />
                <span>Become visible.</span>
              </h2>

              <p>
                Your learning shouldn't disappear into a notebook.
                Every challenge creates something you can build on,
                share and prove.
              </p>

              <div className="benefit-list">
                <div>
                  <span>✓</span>
                  <div>
                    <strong>Build consistency</strong>
                    <p>Turn coding into a daily habit.</p>
                  </div>
                </div>

                <div>
                  <span>✓</span>
                  <div>
                    <strong>Create public proof</strong>
                    <p>Make your progress visible.</p>
                  </div>
                </div>

                <div>
                  <span>✓</span>
                  <div>
                    <strong>Build your portfolio</strong>
                    <p>Finish with 60 days of real work.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="benefit-visual">
              <div className="visibility-card">
                <div className="visibility-header">
                  <div className="profile-circle">A</div>

                  <div>
                    <strong>Your progress</strong>
                    <span>Public learning journey</span>
                  </div>
                </div>

                <div className="visibility-chart">
                  {Array.from({ length: 14 }).map((_, index) => (
                    <span
                      key={index}
                      style={{
                        height: `${30 + ((index * 17) % 65)}%`,
                      }}
                    />
                  ))}
                </div>

                <div className="visibility-footer">
                  <div>
                    <strong>42</strong>
                    <span>commits</span>
                  </div>

                  <div>
                    <strong>28</strong>
                    <span>posts</span>
                  </div>

                  <div>
                    <strong>12</strong>
                    <span>streak</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}

        <section id="challenge" className="final-cta">
          <div className="container">
            <div className="cta-card">
              <div className="cta-glow" />

              <span className="section-kicker light">
                YOUR NEXT 60 DAYS
              </span>

              <h2>
                Ready to start
                <br />
                <span>building?</span>
              </h2>

              <p>
                One day. One challenge. One proof of work.
              </p>

              <Button to="/dashboard" variant="light">
                Start the challenge
                <span>→</span>
              </Button>
            </div>
          </div>
        </section>

        <footer className="landing-footer">
          <div className="container">
            <strong>ABTalks</strong>
            <span>Build. Ship. Get noticed.</span>
          </div>
        </footer>
      </main>
    </PageReveal>
  );
}

export default LandingPage;