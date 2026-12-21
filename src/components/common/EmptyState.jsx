import { Link } from "react-router-dom";

function EmptyState({ icon = "✦", title, description, actionLabel, actionTo, headingLevel = "h2" }) {
  const Heading = headingLevel;

  return (
    <section className="empty-state">
      <span className="empty-state-icon" aria-hidden="true">{icon}</span>
      <Heading>{title}</Heading>
      <p>{description}</p>
      {actionLabel && actionTo && <Link className="button button-primary" to={actionTo}>{actionLabel}</Link>}
    </section>
  );
}

export default EmptyState;
