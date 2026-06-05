# SpaceBook — Workspace Reservation SPA

A Single Page Application (SPA) for managing shared workspace reservations in a company environment.

---

## Description

SpaceBook allows employees to book shared spaces (meeting rooms, private offices, coworking areas, auditoriums) and administrators to manage all reservations. Built with Vanilla JavaScript, Vite, TailwindCSS, and JSON Server.

---

## Technologies Used

- JavaScript ES6+ (Vanilla JS)
- Vite 8
- TailwindCSS 4
- JSON Server 1.x
- Concurrently
- HTML5 / CSS3

---

## Installation

```bash
npm install
```

---

## Running the Project

```bash
npm run dev
```

This command starts both:
- **Vite** dev server → `http://localhost:5173`
- **JSON Server** → `http://localhost:3001`

---

## Running json-server Only

```bash
npx json-server --watch db.json --port 3001
```

---

## Test Users

| Role  | Email            | Password  |
|-------|------------------|-----------|
| Admin | admin@test.com   | Admin123* |
| User  | user@test.com    | User123*  |
| User  | user2@test.com   | User123*  |

---

## Project Structure

```
src/
├── api/
│   └── http.js                  # Fetch wrapper (GET, POST, PUT, PATCH, DELETE)
├── assets/
├── components/
│   ├── ReservationCard.js       # Card with role-based action buttons
│   └── Sidebar.js               # Navigation sidebar with logout
├── controllers/
│   ├── home.controller.js       # Reservation listing + approve/reject/cancel/delete
│   └── login.controller.js      # Auth form handling
├── router/
│   └── router.js                # SPA router with auth + role guards
├── services/
│   └── reservation.service.js   # Full CRUD for /reservations endpoint
├── views/
│   ├── homeView.js              # Main dashboard (role-aware)
│   ├── loginView.js             # Login form
│   └── notFound.js              # 404 page
├── main.js                      # Entry point
├── style.css                    # Tailwind import
└── utils.js                     # Session helpers (save/get/remove/isAuth/isAdmin)
```

---

## Role Permissions

### Admin
- View **all** reservations
- Approve / reject pending reservations
- Edit any reservation
- Delete any reservation

### User
- Create reservations
- View **only their own** reservations
- Edit their own **pending** reservations
- Cancel their own pending or approved reservations

### Route Protection
- Unauthenticated users are redirected to `/` (login)
- Authenticated users visiting `/` are redirected to `/home`
- Unknown routes show the 404 page

---

## Technical Decisions

| Decision | Reason |
|----------|--------|
| History API routing | Cleaner URLs than hash routing; easier to extend |
| localStorage for session | Persists across browser tabs and page refreshes as required |
| Password validated on client | json-server has no auth layer; filtering by email then matching password client-side avoids exposing all users |
| Event delegation on reservation list | Single listener on container instead of one per card, avoids duplicate listeners on re-render |
| `readyState` check in main.js | Covers both cold loads and Vite HMR fast-refresh where DOMContentLoaded may already have fired |

---

## Bugs Fixed from Base Project

1. **`reservation.service.js`** — `getReservation` renamed to `getReservations` (homeController imported the plural form, causing a runtime crash).
2. **`Sidebar.js`** — logout did not call `removeSession()`, so session persisted in localStorage and the router immediately redirected back to `/home`.
3. **`router.js`** — no authentication or role guards existed; added guards so unauthenticated users cannot access private routes.
4. **`router.js`** — fallback route used `loginView` instead of `NotFoundView`.
5. **`homeView.js`** — broken Tailwind class `p bg-slate-100` (missing padding size) corrected to `p-6 bg-slate-100`.
6. **`notFound.js`** — `#goHome` button had no event listener attached anywhere.
7. **`login.controller.js`** — used `alert()` for errors with no DOM element; replaced with inline `#loginError` div.
8. **`db.json`** — passwords did not match the spec (`Admin123*` / `User123*`).
9. **`main.js`** — `DOMContentLoaded` alone can miss the event under Vite HMR; added `readyState` check.
10. **`utils.js`** — `getSession()` had no try/catch; corrupted localStorage value caused silent crash.
