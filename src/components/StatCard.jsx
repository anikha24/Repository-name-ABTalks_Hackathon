function StatCard({ icon, label, value, suffix }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>

      <div>
        <p>{label}</p>

        <div className="stat-value">
          {value}
          <span>{suffix}</span>
        </div>
      </div>
    </div>
  );
}

export default StatCard;