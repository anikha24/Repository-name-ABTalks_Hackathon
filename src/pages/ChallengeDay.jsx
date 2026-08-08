import { Link } from "react-router-dom";
import { todayTask, student } from "../data/mockData.js";

function ChallengeDay() {
  return (
    <main className="day-page">

      <header className="day-header">

        <Link to="/dashboard" className="back-button">
          ←
        </Link>

        <div>
          <span className="small-label">CHALLENGE</span>
          <strong>DAY {todayTask.day}</strong>
        </div>

        <div className="day-count">
          {todayTask.day}/{student.totalDays}
        </div>

      </header>

      <section className="day-hero">

        <span className="day-badge">
          TODAY'S BUILD
        </span>

        <h1>{todayTask.title}</h1>

        <p>
          {todayTask.description}
        </p>

        <div className="task-meta">

          <span>⏱ {todayTask.estimatedTime}</span>

          <span>● {todayTask.difficulty}</span>

        </div>

      </section>

      <section className="build-section">

        <span className="small-label">
          WHAT TO BUILD
        </span>

        <h2>Your mission</h2>

        <div className="mission-card">

          <p>
            Build a responsive landing page that works beautifully
            on mobile and desktop.
          </p>

          <ul>
            <li>Include a clear hero section.</li>
            <li>Add at least one call-to-action.</li>
            <li>Make the design responsive.</li>
            <li>Use clean, reusable code.</li>
          </ul>

        </div>

      </section>

      <section className="proof-section">

        <span className="small-label">
          PROOF OF WORK
        </span>

        <h2>Show that you built it.</h2>

        <p className="proof-description">
          Submit both links before marking today's challenge complete.
        </p>

        <div className="proof-card">

          <label>GitHub repository / commit</label>

          <input
            type="url"
            placeholder="https://github.com/..."
          />

          <label>LinkedIn post</label>

          <input
            type="url"
            placeholder="https://linkedin.com/posts/..."
          />

          <button className="primary-button full-button">
            Submit today's proof →
          </button>

        </div>

      </section>

      <section className="tip-card">

        <span>💡</span>

        <div>
          <strong>Build in public tip</strong>

          <p>
            Don't wait until your project is perfect.
            Share what you learned today.
          </p>
        </div>

      </section>

    </main>
  );
}

export default ChallengeDay;