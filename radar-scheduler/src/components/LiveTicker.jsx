import { useState, useEffect } from "react";
import "../styles/LiveTicker.css";

const MESSAGES = [
  "New signal burst detected on primary radar.",
  "Backup radar sync completed successfully.",
  "Antenna array calibration in progress.",
  "Data link latency normalised.",
  "Cooling system temperature optimal.",
  "Network uplink speed verified.",
  "Power supply reading nominal.",
  "Signal processor running at full capacity.",
];

export default function LiveTicker() {
  const [message, setMessage] = useState(MESSAGES[0]);

  // Rotate ticker message every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const idx = Math.floor(Math.random() * MESSAGES.length);
      setMessage(MESSAGES[idx]);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="live-ticker">
      <span className="ticker-dot" />
      <span className="ticker-text">{message}</span>
    </div>
  );
}
