import { Link } from "react-router-dom";

function EmptyState({ icon = "✦", title, description, actionLabel, actionTo }) {
  return (
    <section className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">{icon}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      {actionLabel && actionTo && <Link className="button button-primary" to={actionTo}>{actionLabel}</Link>}
    </section>
  );
}

export default EmptyState;