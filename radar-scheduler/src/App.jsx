import { useState } from "react";
import HealthStatus from "./pages/HealthStatus";
import EventList from "./pages/EventList";
import "./styles/App.css";

export default function App() {
  const [activePage, setActivePage] = useState("health");

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-brand">◈ RADAR SCHEDULER</div>
        <div className="nav-tabs">
          <button
            className={`nav-tab ${activePage === "health" ? "active" : ""}`}
            onClick={() => setActivePage("health")}
          >
            🛡 Health Status
          </button>
          <button
            className={`nav-tab ${activePage === "events" ? "active" : ""}`}
            onClick={() => setActivePage("events")}
          >
            📡 Event List
          </button>
        </div>
      </nav>

      {/* PAGES */}
      <main className="main-content">
        {activePage === "health" && <HealthStatus />}
        {activePage === "events" && <EventList />}
      </main>
    </div>
  );
}
