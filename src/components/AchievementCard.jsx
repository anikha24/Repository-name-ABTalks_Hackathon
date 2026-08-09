function AchievementCard({ achievement }) {
  return (
    <div
      className={`achievement-card ${
        achievement.unlocked ? "unlocked" : "locked"
      }`}
    >
      <div className="achievement-icon">
        {achievement.icon}
      </div>

      <div>
        <strong>{achievement.title}</strong>
        <p>{achievement.description}</p>
      </div>

      {achievement.unlocked && (
        <span className="achievement-check">✓</span>
      )}
    </div>
  );
}

export default AchievementCard;