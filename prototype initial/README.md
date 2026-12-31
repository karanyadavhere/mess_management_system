# MessMate — Hostel Mess Management System

A clickable frontend prototype built from the **Hostel Mess Management System** project overview, using realistic mock data and `localStorage` persistence so every change stays synced live across both Student and Authority views.

## Tech Stack (Beginner-Friendly & Project-Relevant)

- **React (Vite)** — Fast, modern UI library with simple component-based structure
- **Tailwind CSS** — Quick, clean responsive styling with zero CSS clutter
- **Recharts** — Simple, readable interactive charts for headcount and waste trends
- **Lucide React** — Crisp UI icons
- **localStorage** — Built-in browser storage so skipping meals, feedback, logs, and poll votes persist without needing a backend

## Features Implemented

### Quick Role Switcher (Top Header)
Switch instantly between **Student** (`Aarav Sharma · Room B-204`) and **Authority** (`Mess Warden & Committee`) with no login required — ideal for hackathon demos.

### Student Portal
- **Overview** — Today's meal quick toggles, pending post-meal review alert, rebate summary, and trending polls
- **Meal Skipping** — 7-day planner + custom future date picker to skip Breakfast (₹45), Lunch (₹70), or Dinner (₹65), or skip a full day
- **Rebate Wallet** — Live rebate calculation, credited vs scheduled breakdown, net mess bill estimate, ledger table, and printable monthly statement
- **Meal Feedback** — Notification bell + post-meal review modal (1–5 stars, tags, "What should change?") and **Demo Trigger** buttons to simulate meal-end alerts

### Authority Portal
- **Headcount Plan** — Day-wise numbers of students eating vs skipping each meal (live-synced with Student toggles!), 7-day skip chart, and suggested cooking quantities (kg)
- **Daily Logs** — Record food cooked & wasted (kg), auto-calculated waste % badges, estimated loss (₹), filter by meal, and delete entries
- **Waste Trends** — Cooked vs wasted area chart, waste % by meal type bar chart, automatic over-cooking alert & monthly saving estimate, and student satisfaction pulse
- **Student Records** — Authority-managed student roster with search, block filter, Add Student modal, and Import CSV (Demo)

### Complaints & Polls (Unified Panel)
- Single panel for raising **complaints** and creating **polls** (including upgrades like a TV or extra dustbins)
- Live upvoting so the most common concerns automatically rise to the top
- Interactive poll voting with live percentage bars
- Authority mode includes inline **Update Status & Reply** (`Open` → `Under Review` → `Planned` → `Resolved`)

## Run Locally

```bash
npm install
npm run dev
```

*(On Windows PowerShell if script execution is restricted, use `npm.cmd install` and `npm.cmd run dev`.)*
