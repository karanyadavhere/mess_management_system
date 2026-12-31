# Mess Management System

A working hostel mess management web application featuring a minimal glassmorphism UI, magnetic buttons, Light/Dark modes, three separate login portals (**Student**, **Authority**, **Management**), face-scan meal attendance, points-only rebate vouchers, food-waste analytics, and unified complaints/polls.

## Portals & Demo Credentials

- **Student Portal** (`#/student-login`): `aarav.sharma` / `student123`
- **Authority Portal** (`#/authority-login`): `warden.mehta` / `warden123`
- **Management Portal** (`#/management-login`): `webadmin.ops` / `manage123`

*(Prototype mode accepts any username on each portal.)*

## Key Features

- **Three Dedicated Login Portals** — Separate glassmorphism sign-in pages for Students, Authorities, and Management.
- **Face-Scan Attendance** — Automatic attendance logs (no pre-skipping required) with a live demo simulator.
- **Points-Only Rebate System** — Missing a **Paneer** or **Non-Veg** meal earns **+1 pt**; **4 pts = 1 Snack or Tiffin** (no cash payouts or full-meal claims).
- **Separate Rebate Policy Section** — Clean standalone reference page (`#/policy` and inside every portal sidebar).
- **Counter Voucher Redemption** — Students claim voucher codes (`TIF-XXXX`) and Authorities verify/redeem them live.
- **Waste Logs & Trends** — Daily cooked vs. wasted food logs with interactive Recharts visualizations.
- **Complaints & Polls** — Upvoting pushes top concerns up; Authorities & Management can update status and reply.
- **Management Console** — Live rebate policy controls, account provisioning, magnetic UI toggle, and audit logs.

## Tech Stack

- React 18 (Vite)
- Tailwind CSS
- Recharts
- Lucide React
- `localStorage` client-side persistence

## Run Locally

```bash
npm install
npm run dev
```

*Note: The earlier draft is archived inside `prototype initial/`.*
