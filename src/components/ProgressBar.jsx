function ProgressBar({ value = 0, label = true }) {
  return (
    <div className="progress-wrapper">
      {label && (
        <div className="progress-label">
          <span>Challenge progress</span>
          <strong>{value}%</strong>
        </div>
      )}

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;