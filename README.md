# Sonar Bangla Brick Industries — ERP (Client Demo)

A frontend-only ERP/Business Management System prototype for a Brick Manufacturing Company, built for client demonstration.

## Tech Stack
- React 19 + Vite
- Tailwind CSS (light/dark mode)
- React Router DOM
- Recharts
- Lucide React (icons)
- React Hot Toast (notifications)

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (e.g. http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## What's Inside

This is a **frontend-only demo** — there is no backend, database, or real authentication.
All data lives in `src/data/mockData.js` and is loaded into a React Context
(`src/context/DataContext.jsx`) that supports Add/Edit/Delete actions with local state,
so the app feels fully functional (forms, tables, modals, toasts, charts) without a server.

### Modules
Dashboard · Production (Overview / Add / History) · Kilns (list + detail) ·
Inventory (Stock Overview / Movements / Adjustment) · Sales (History / New Sale / Invoices / Printable Invoice) ·
Customers (list + detail/ledger) · Purchases (History / New Purchase) ·
Suppliers (list + detail/ledger) · Transport (Vehicles / Drivers / Trips) ·
Finance (Overview / Income / Expenses / Payments) · Profit & Loss · Reports Center ·
Users & Roles (permissions matrix) · Settings (Company / Invoice / Financial / Notifications)

### Design
Deep navy/slate + white/gray palette with green (success), amber (warning), and red (error) accents.
Fully responsive (desktop / tablet / mobile) with a collapsible sidebar and mobile drawer.
Light and dark mode, persisted to `localStorage`.
