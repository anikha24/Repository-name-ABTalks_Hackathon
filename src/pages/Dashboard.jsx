import { Link } from "react-router-dom";
import {
  student,
  todayTask,
  achievements,
} from "../data/mockData.js";

function Dashboard() {
  const progress = (student.completedDays / student.totalDays) * 100;

  return (
    <main className="dashboard-page">

      <header className="topbar">

        <div>
          <div className="brand">
            <span className="brand-dot"></span>
            ABTalks
          </div>

          <p className="eyebrow">60 DAY CHALLENGE</p>
        </div>

        <div className="profile">
          {student.name.charAt(0)}
        </div>

      </header>

      <section className="welcome">

        <p className="muted">GOOD EVENING, {student.name.toUpperCase()}</p>

        <h1>
          Keep the streak
          <br />
          <span>alive.</span>
        </h1>

      </section>

      <section className="streak-card">

        <div className="streak-icon">
          🔥
        </div>

        <div>
          <span className="small-label">CURRENT STREAK</span>
          <strong>{student.streak} days</strong>
        </div>

        <div className="streak-side">
          Day {student.currentDay}
          <span>of {student.totalDays}</span>
        </div>

      </section>

      <section className="progress-section">

        <div className="section-heading">
          <div>
            <span className="small-label">YOUR PROGRESS</span>
            <h2>{student.completedDays} of {student.totalDays} days</h2>
          </div>

          <strong>{student.completion}%</strong>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

      </section>

      <section className="task-section">

        <div className="section-heading">
          <div>
            <span className="small-label">TODAY'S TASK</span>
            <h2>Day {todayTask.day}</h2>
          </div>

          <span className="difficulty">
            {todayTask.difficulty}
          </span>
        </div>

        <div className="task-card">

          <h3>{todayTask.title}</h3>

          <p>{todayTask.description}</p>

          <div className="skill-list">
            {todayTask.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>

          <Link
            to={`/day/${todayTask.day}`}
            className="primary-button full-button"
          >
            Open today's challenge →
          </Link>

        </div>

      </section>

      <section className="standing-card">

        <div>
          <span className="small-label">YOUR STANDING</span>
          <h2>#{student.rank}</h2>
        </div>

        <p>
          Keep completing daily tasks to move up the leaderboard.
        </p>

      </section>

      <section className="achievements">

        <div className="section-heading">
          <div>
            <span className="small-label">ACHIEVEMENTS</span>
            <h2>Your wins</h2>
          </div>
        </div>

        {achievements.map((achievement) => (
          <div className="achievement" key={achievement.title}>

            <div className="achievement-icon">
              {achievement.icon}
            </div>

            <div>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </div>

          </div>
        ))}

      </section>

    </main>
  );
}

export default Dashboard;