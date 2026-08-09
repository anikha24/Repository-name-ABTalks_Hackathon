import { useNavigate } from "react-router-dom";

import {
  student,
  todayTask,
  achievements,
  stats,
} from "../data/mockData";

import Button from "../components/Button";
import ProgressBar from "../components/ProgressBar";
import StatCard from "../components/StatCard";
import TaskCard from "../components/TaskCard";
import AchievementCard from "../components/AchievementCard";
import PageReveal from "../components/PageReveal";

function Dashboard() {
  const navigate = useNavigate();

  const progress = Math.round(
    (student.completedDays / student.totalDays) * 100
  );

  return (
    <PageReveal>
      <main className="dashboard-page">
        {/* TOPBAR */}

        <header className="topbar">
          <div className="dashboard-container topbar-inner">
            <button
              className="dashboard-brand"
              onClick={() => navigate("/")}
            >
              <span className="brand-mark">A</span>
              <span>
                AB<span>Talks</span>
              </span>
            </button>

            <div className="topbar-actions">
              <button className="notification-button">
                <span>♢</span>
                <i />
              </button>

              <button className="profile-button">
                <span>A</span>
              </button>
            </div>
          </div>
        </header>

        <div className="dashboard-container">
          {/* WELCOME */}

          <section className="welcome">
            <div>
              <span className="welcome-label">YOUR 60-DAY JOURNEY</span>

              <h1>
                Good evening,
                <br />
                <span>{student.name} 👋</span>
              </h1>

              <p>
                Keep the momentum going. Your next win is one task
                away.
              </p>
            </div>

            <div className="track-pill">
              <span>TRACK</span>
              {student.track}
            </div>
          </section>

          {/* STATS */}

          <section className="stats-grid">
            {stats.map((stat) => (
              <StatCard
                key={stat.label}
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
                suffix={stat.suffix}
              />
            ))}
          </section>

          {/* STREAK + PROGRESS */}

          <section className="dashboard-main-grid">
            <div className="streak-card">
              <div className="streak-glow" />

              <div className="streak-top">
                <div>
                  <span className="card-eyebrow">
                    CURRENT STREAK
                  </span>

                  <div className="streak-number">
                    {student.streak}
                    <small>days</small>
                  </div>
                </div>

                <div className="streak-fire">🔥</div>
              </div>

              <div className="streak-message">
                <strong>You're on a roll.</strong>
                <span>Don't break the chain today.</span>
              </div>

              <div className="week-strip">
                {["M", "T", "W", "T", "F", "S", "S"].map(
                  (day, index) => (
                    <div
                      key={`${day}-${index}`}
                      className={
                        index < 6
                          ? "week-day completed"
                          : "week-day current"
                      }
                    >
                      <span>{day}</span>
                      <i>{index < 6 ? "✓" : "•"}</i>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="progress-card">
              <div className="card-heading">
                <div>
                  <span className="card-eyebrow">
                    CHALLENGE PROGRESS
                  </span>

                  <h2>
                    Day {student.day}{" "}
                    <span>of {student.totalDays}</span>
                  </h2>
                </div>

                <div className="progress-circle">
                  <strong>{progress}%</strong>
                </div>
              </div>

              <ProgressBar value={progress} />

              <div className="progress-footer">
                <span>{student.completedDays} days completed</span>
                <span>
                  {student.totalDays - student.completedDays} remaining
                </span>
              </div>
            </div>
          </section>

          {/* TODAY */}

          <section className="task-section">
            <div className="section-heading">
              <div>
                <span className="card-eyebrow">TODAY</span>
                <h2>Today's mission</h2>
              </div>

              <span className="section-date">DAY {student.day}</span>
            </div>

            <TaskCard task={todayTask} />
          </section>

          {/* STANDING */}

          <section className="standing-card">
            <div className="standing-content">
              <span className="card-eyebrow">YOUR STANDING</span>

              <h2>
                You're ahead of{" "}
                <span>{student.standing}</span> of challengers.
              </h2>

              <p>
                Consistency is your competitive advantage. Keep
                shipping every day.
              </p>

              <Button to="/day/12" variant="dark">
                Continue building
                <span>→</span>
              </Button>
            </div>

            <div className="standing-visual">
              <div className="standing-ring">
                <div>
                  <strong>18%</strong>
                  <span>TOP</span>
                </div>
              </div>
            </div>
          </section>

          {/* ACHIEVEMENTS */}

          <section className="achievements">
            <div className="section-heading">
              <div>
                <span className="card-eyebrow">MILESTONES</span>
                <h2>Achievements</h2>
              </div>

              <span className="achievement-count">
                3 / 4 unlocked
              </span>
            </div>

            <div className="achievements-grid">
              {achievements.map((achievement) => (
                <AchievementCard
                  key={achievement.title}
                  achievement={achievement}
                />
              ))}
            </div>
          </section>

          {/* FOOTER */}

          <footer className="dashboard-footer">
            <span>ABTalks</span>
            <p>Keep building. Keep showing up.</p>
          </footer>
        </div>
      </main>
    </PageReveal>
  );
}

export default Dashboard;