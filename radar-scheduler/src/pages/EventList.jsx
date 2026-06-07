import { useState, useEffect } from "react";
import EventItem from "../components/EventItem";
import LiveTicker from "../components/LiveTicker";
import "../styles/EventList.css";

// Initial demo events
const INITIAL_EVENTS = [
  { id: 1, title: "Radar Boot Sequence",   priority: "high",   status: "done",    time: "08:00" },
  { id: 2, title: "Signal Calibration",    priority: "medium", status: "active",  time: "09:30" },
  { id: 3, title: "Network Health Check",  priority: "low",    status: "pending", time: "11:00" },
];

// Status cycle: pending → active → done → pending
const STATUS_CYCLE = ["pending", "active", "done"];

// Get current HH:MM time string
function getCurrentTime() {
  const now = new Date();
  return now.getHours().toString().padStart(2, "0") + ":" +
         now.getMinutes().toString().padStart(2, "0");
}

export default function EventList() {
  const [events, setEvents]     = useState(INITIAL_EVENTS);
  const [title, setTitle]       = useState("");
  const [priority, setPriority] = useState("medium");
  const [nextId, setNextId]     = useState(4);

  // Add a new event
  function addEvent() {
    if (!title.trim()) return; // don't add empty
    const newEvent = {
      id: nextId,
      title: title.trim(),
      priority,
      status: "pending",
      time: getCurrentTime(),
    };
    setEvents((prev) => [newEvent, ...prev]);
    setNextId((id) => id + 1);
    setTitle(""); // clear input
  }

  // Delete an event by id
  function deleteEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  }

  // Auto-cycle one random event's status every 4 seconds
  useEffect(() => {
    if (events.length === 0) return;
    const timer = setInterval(() => {
      setEvents((prev) => {
        const idx = Math.floor(Math.random() * prev.length);
        return prev.map((ev, i) => {
          if (i !== idx) return ev;
          const curIdx = STATUS_CYCLE.indexOf(ev.status);
          const nextStatus = STATUS_CYCLE[(curIdx + 1) % STATUS_CYCLE.length];
          return { ...ev, status: nextStatus };
        });
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [events.length]);

  // Submit on Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter") addEvent();
  }

  return (
    <div className="event-page">
      <h1 className="page-title">📡 Live Event List</h1>

      {/* Live status ticker */}
      <LiveTicker />

      {/* Add event form */}
      <div className="event-controls">
        <input
          className="event-input"
          placeholder="Enter event title…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <select
          className="event-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
        <button className="add-btn" onClick={addEvent}>+ ADD</button>
      </div>

      {/* Event list */}
      <div className="event-list">
        {events.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <p>No events yet. Add one above!</p>
          </div>
        ) : (
          events.map((ev) => (
            <EventItem
              key={ev.id}
              event={ev}
              onDelete={() => deleteEvent(ev.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
