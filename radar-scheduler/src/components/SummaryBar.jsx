import "../styles/SummaryBar.css";

export default function SummaryBar({ ok, warn, error }) {
  return (
    <div className="summary-bar">
      <div className="sb-item">
        <span className="sb-num ok">{ok}</span>
        <span className="sb-label">Operational</span>
      </div>
      <div className="sb-item">
        <span className="sb-num warn">{warn}</span>
        <span className="sb-label">Warning</span>
      </div>
      <div className="sb-item">
        <span className="sb-num error">{error}</span>
        <span className="sb-label">Critical</span>
      </div>
    </div>
  );
}
