# ◈ Radar Scheduler

A React.js app to monitor radar health status and manage scheduled events.

---

## 📁 Project Structure

```
radar-scheduler/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              ← App entry point
    ├── App.jsx               ← Root component + Navbar
    ├── pages/
    │   ├── HealthStatus.jsx  ← Page 1: Radar health cards
    │   └── EventList.jsx     ← Page 2: Live event list
    ├── components/
    │   ├── RadarCard.jsx     ← Single radar status card
    │   ├── SummaryBar.jsx    ← OK / Warn / Error counts
    │   ├── EventItem.jsx     ← Single event row
    │   └── LiveTicker.jsx    ← Auto-rotating ticker
    └── styles/
        ├── App.css           ← Global styles + navbar
        ├── HealthStatus.css
        ├── RadarCard.css
        ├── SummaryBar.css
        ├── EventList.css
        ├── EventItem.css
        └── LiveTicker.css
```

---

## 🚀 How to Run

**Step 1 — Install dependencies**
```bash
npm install
```

**Step 2 — Start development server**
```bash
npm run dev
```

**Step 3 — Open in browser**
```
http://localhost:5173
```

---

## ✨ Features

### Page 1 — Radar Health Status
- 8 radar system cards (Primary, Backup, Signal Processor, etc.)
- Each card shows: ● Operational / ⚠ Warning / ✖ Critical
- Color-coded top border + pulsing dot animation
- Summary bar shows counts of OK / Warning / Critical
- **Auto-refreshes every 10 seconds** + manual Refresh button

### Page 2 — Live Event List
- Add events with a title + priority (High / Medium / Low)
- Events show: title, scheduled time, priority, and status badge
- **Status auto-cycles** every 4 seconds (Pending → Active → Done)
- Live ticker rotates radar messages at the top
- Delete any event with the ✕ button
- Press **Enter** to quickly add events

---

## 🛠 Built With
- **React 18** (useState, useEffect hooks)
- **Vite** (fast dev server)
- **Plain CSS** (no extra libraries)
- **Google Fonts** — Orbitron + Exo 2
