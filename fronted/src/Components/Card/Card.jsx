import "./Card.css";

function Card({
  title,
  number,
  subtitle,
  color,
  icon,
}) {
  return (
    <div
      className="dashboard-card"
      style={{
        borderTop: `6px solid ${color}`,
      }}
    >
      <div className="card-header">

        <div>
          <h3>{title}</h3>

          <h1>{number}</h1>

          <p>{subtitle}</p>
        </div>

        <div
          className="card-icon"
          style={{
            background: color,
          }}
        >
          {icon}
        </div>

      </div>
    </div>
  );
}

export default Card;
