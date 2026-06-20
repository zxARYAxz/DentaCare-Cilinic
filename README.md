# DentaCare Clinic

A fully client-side dental clinic website built with React, Vite, and Tailwind CSS. All data is persisted in `localStorage` — no backend required.

## Features

- **Public site**: Homepage with doctors, services, hours, contact map
- **Booking flow**: 7-step appointment booking with calendar, time slots, payment simulation, and printable appointment card
- **Staff dashboard**: Login, appointments table with filters, calendar view, quick stats
- **Bilingual**: English / Persian (RTL) toggle

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Staff Login

| Email | Password |
|-------|----------|
| staff@dentacare.com | staff123 |
| admin@dentacare.com | admin456 |

## Build

```bash
npm run build
npm run preview
```

## Tech Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS
- date-fns
- react-calendar

## localStorage Keys

- `doctors` — seeded on first load
- `appointments` — all booked appointments
- `staffSession` — staff login session
