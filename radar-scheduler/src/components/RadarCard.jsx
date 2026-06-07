import "../styles/RadarCard.css";

// Labels shown for each status
const STATUS_LABELS = {
  ok:    "● Operational",
  warn:  "⚠ Warning",
  error: "✖ Critical",
};

export default function RadarCard({ name, status, detail }) {
  return (
    <div className={`radar-card ${status}`}>
      {/* Colored top bar */}
      <div className="card-top-bar" />

      <div className="card-name">{name}</div>

      <div className={`card-status ${status}`}>
        <span className={`status-dot ${status}`} />
        {STATUS_LABELS[status]}
      </div>

      <div className="card-detail">{detail}</div>
    </div>
  );
}
