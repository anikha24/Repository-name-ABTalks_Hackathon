import Button from "./Button";

function TaskCard({ task }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <div className="task-day">
          <span>DAY</span>
          <strong>{task.day}</strong>
        </div>

        <div className="task-meta">
          <span>{task.category}</span>
          <span>{task.duration}</span>
        </div>
      </div>

      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <div className="task-footer">
        <span className="difficulty">
          <i />
          {task.difficulty}
        </span>

        <Button to="/day/12">
          Start challenge
          <span>→</span>
        </Button>
      </div>
    </article>
  );
}

export default TaskCard;