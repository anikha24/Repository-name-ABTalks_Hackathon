import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { todayTask, student } from "../data/mockData";
import Button from "../components/Button";
import PageReveal from "../components/PageReveal";

function ChallengeDay() {
  const navigate = useNavigate();

  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!github.trim() || !linkedin.trim()) {
      return;
    }

    localStorage.setItem(
      "abtalks-day-12-proof",
      JSON.stringify({
        github,
        linkedin,
        submittedAt: new Date().toISOString(),
      })
    );

    setSubmitted(true);
  };

  return (
    <PageReveal>
      <main className="day-page">
        <header className="day-topbar">
          <div className="day-container">
            <button
              className="back-button"
              onClick={() => navigate("/dashboard")}
            >
              <span>←</span>
              Dashboard
            </button>

            <div className="day-progress">
              <span>DAY</span>
              <strong>
                {student.day}/{student.totalDays}
              </strong>
            </div>
          </div>
        </header>

        <div className="day-container day-content">
          {/* HEADER */}

          <section className="day-heading">
            <div className="day-number-large">12</div>

            <div>
              <span className="section-kicker">TODAY'S CHALLENGE</span>

              <h1>{todayTask.title}</h1>

              <div className="day-meta-row">
                <span>◷ {todayTask.duration}</span>
                <span>•</span>
                <span>{todayTask.difficulty}</span>
                <span>•</span>
                <span>{todayTask.category}</span>
              </div>
            </div>
          </section>

          {/* DESCRIPTION */}

          <section className="day-card">
            <span className="card-eyebrow">THE MISSION</span>

            <p className="mission-description">
              {todayTask.description}
            </p>

            <div className="objectives">
              <h3>What you need to build</h3>

              {todayTask.objectives.map((objective, index) => (
                <div className="objective" key={objective}>
                  <span>{index + 1}</span>
                  <p>{objective}</p>
                </div>
              ))}
            </div>
          </section>

          {/* PRO TIP */}

          <section className="tip-card">
            <div className="tip-icon">💡</div>

            <div>
              <span>PRO TIP</span>
              <p>{todayTask.tip}</p>
            </div>
          </section>

          {/* PROOF */}

          <section className="submission-section">
            <div className="section-heading">
              <div>
                <span className="card-eyebrow">FINAL STEP</span>
                <h2>Show your proof</h2>
              </div>
            </div>

            <p className="submission-intro">
              You built it. Now make your work visible.
              Submit both links to complete today's challenge.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="proof-field">
                <div className="proof-icon github-icon">
                  GH
                </div>

                <div className="field-content">
                  <label htmlFor="github">
                    GitHub repository or commit
                  </label>

                  <input
                    id="github"
                    type="url"
                    placeholder="https://github.com/..."
                    value={github}
                    onChange={(event) =>
                      setGithub(event.target.value)
                    }
                  />

                  <small>
                    Link to the code you created today.
                  </small>
                </div>
              </div>

              <div className="proof-field">
                <div className="proof-icon linkedin-icon">
                  in
                </div>

                <div className="field-content">
                  <label htmlFor="linkedin">
                    LinkedIn post
                  </label>

                  <input
                    id="linkedin"
                    type="url"
                    placeholder="https://linkedin.com/posts/..."
                    value={linkedin}
                    onChange={(event) =>
                      setLinkedin(event.target.value)
                    }
                  />

                  <small>
                    Share what you built and learned.
                  </small>
                </div>
              </div>

              {submitted ? (
                <div className="success-message">
                  <span>✓</span>

                  <div>
                    <strong>Day 12 submitted!</strong>
                    <p>
                      Your proof of work has been saved.
                    </p>
                  </div>
                </div>
              ) : (
                <Button type="submit" className="submit-button">
                  Complete Day 12
                  <span>→</span>
                </Button>
              )}
            </form>
          </section>

          {/* COMPLETION */}

          <div className="completion-note">
            <span>🔒</span>

            <p>
              Your progress is saved locally for this prototype.
              Complete both proof links to finish the day.
            </p>
          </div>
        </div>
      </main>
    </PageReveal>
  );
}

export default ChallengeDay;