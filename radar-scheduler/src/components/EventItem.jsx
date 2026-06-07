import "../styles/EventItem.css";

export default function EventItem({ event, onDelete }) {
  const { title, priority, status, time } = event;

  return (
    <div className="event-item">
      {/* Left priority color bar */}
      <div className={`ev-priority ${priority}`} />

      {/* Event info */}
      <div className="ev-body">
        <div className="ev-title">{title}</div>
        <div className="ev-meta">
          Scheduled: {time} &nbsp;|&nbsp; Priority: {priority}
        </div>
      </div>

      {/* Status badge */}
      <span className={`ev-badge ${status}`}>{status}</span>

      {/* Delete button */}
      <button className="del-btn" onClick={onDelete} title="Delete event">
        ✕
      </button>
    </div>
  );
}
