import { useState, useEffect } from "react";
import RadarCard from "../components/RadarCard";
import SummaryBar from "../components/SummaryBar";
import "../styles/HealthStatus.css";

// List of all radar systems to monitor
const RADAR_SYSTEMS = [
  { name: "Primary Radar",    key: "primary"  },
  { name: "Backup Radar",     key: "backup"   },
  { name: "Signal Processor", key: "signal"   },
  { name: "Data Link",        key: "datalink" },
  { name: "Power Supply",     key: "power"    },
  { name: "Antenna Array",    key: "antenna"  },
  { name: "Network Uplink",   key: "network"  },
  { name: "Cooling System",   key: "cooling"  },
];

// Randomly pick a status for simulation
function getRandomStatus() {
  const rand = Math.random();
  if (rand < 0.6) return "ok";
  if (rand < 0.85) return "warn";
  return "error";
}

// Return a fake detail message based on status
function getDetail(status) {
  const messages = {
    ok:    ["All systems nominal", "Running at 100%", "No faults detected"],
    warn:  ["Latency spike detected", "Minor packet loss", "Temp above threshold"],
    error: ["Connection lost", "Hardware fault", "Timeout exceeded"],
  };
  const pool = messages[status];
  return pool[Math.floor(Math.random() * pool.length)];
}

// Build fresh health data for all systems
function buildHealthData() {
  return RADAR_SYSTEMS.map((radar) => {
    const status = getRandomStatus();
    return { ...radar, status, detail: getDetail(status) };
  });
}

export default function HealthStatus() {
  const [systems, setSystems]     = useState(buildHealthData);
  const [lastTime, setLastTime]   = useState(new Date().toLocaleTimeString());

  // Count systems by status
  const counts = systems.reduce(
    (acc, s) => { acc[s.status]++; return acc; },
    { ok: 0, warn: 0, error: 0 }
  );

  // Refresh health data
  function refresh() {
    setSystems(buildHealthData());
    setLastTime(new Date().toLocaleTimeString());
  }

  // Auto-refresh every 10 seconds
  useEffect(() => {
    const timer = setInterval(refresh, 10000);
    return () => clearInterval(timer); // cleanup on unmount
  }, []);

  return (
    <div className="health-page">
      <h1 className="page-title">⬡ Radar Health Status</h1>

      <div className="last-updated">
        Auto-refreshes every 10s &nbsp;|&nbsp; Last updated: <strong>{lastTime}</strong>
        <button className="refresh-btn" onClick={refresh}>↺ Refresh</button>
      </div>

      {/* Summary counts */}
      <SummaryBar ok={counts.ok} warn={counts.warn} error={counts.error} />

      {/* Grid of radar cards */}
      <div className="health-grid">
        {systems.map((sys) => (
          <RadarCard
            key={sys.key}
            name={sys.name}
            status={sys.status}
            detail={sys.detail}
          />
        ))}
      </div>
    </div>
  );
}
