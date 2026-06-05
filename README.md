
Workspace Reservation System SPA

## Overview

This project involves developing a single page application (SPA) using JavaScript, Vite, TailwindCSS and JSON Server.

The application simulates a workspace reservation system where users can authenticate, navigate protected routes, and manage information consumed from a simulated API.

The main objective is to evaluate knowledge related to:

-SPA Architecture
- Authentication
- Role management
- Route protection
- Session persistence
- API consumption
- DOM manipulation
- Modularization of the code
- Good development practices.

---

## Problem context

A company has different shared work spaces:

- Meeting rooms
- Private offices
- Coworking spaces
- Auditoriums

To avoid schedule conflicts and improve internal organization, a platform is required that allows managing reservations for these spaces.

The application must contemplate two roles:

### Administrator (admin)

Can:

- See all reservations
- Create reservations
- Edit reservations
- Delete reservations
- Approve or reject reservations
- Manage workspaces
- Access administrative modules

### User

Can:

- Check available spaces
- Create reservations
- See only your reservations
- Modify pending reservations
- Cancel your own reservations

---

## Technologies used

- JavaScript ES6+
- Vite
- TailwindCSS
- JSON Server
- Concurrently
- HTML5
- CSS3

---

## Delivered base structure

```txt
src
├── assets
├── components
│   └── Sidebar.js
├── controllers
│   └── login.controller.js
├── router
│   └── router.js
├── views
│   ├── loginView.js
│   ├── homeView.js
│   └── notFound.js
├── utils.js
├── main.js
└── style.css
```

---

## Architecture explanation

### Components

Contains reusable interface components.

Example:

```txt
components/
└── Sidebar.js
```

The Sidebar can be reused in different views and centralizes the main navigation of the system.

### Controllers

They contain the business logic and events of the application.

Example:

```txt
controllers/
└── login.controller.js
```
Responsibilities:

- Capture form events
- Validate credentials
- Consume the API
- Manage login
- Redirect users

### Views

They represent the application screens.

At the moment:

- Login
- Home
- Not Found (404)

Each view returns an HTML template that is dynamically rendered within the main container.

### Router

Manage the internal navigation of the SPA.

Responsibilities:

- Render views
- Manage routes
- Protect private views
- Redirect users
- Show 404 pages

### Utils

Contains reusable helper functions.

At the moment:

- Save session
- Get session
- Delete session
- Validate authentication

---

## Mock API

The application uses JSON Server to simulate a REST API.

Administrator user example:

```json
{
  "id": 1,
  "email": "admin@test.com",
  "password": "123456",
  "role": "admin"
}
```

Ejemplo de usuario estándar:

```json
{
  "id": 2,
  "email": "user@test.com",
  "password": "123456",
  "role": "user"
}
```

---

## Environment configuration

Install dependencies:

```bash
npm install
```

Run project:

```bash
npm run dev
```
This command simultaneously raises:

- Vite
- JSON Server

thanks to the use of Concurrently.

---

## Suggested scripts

```json
{
  "scripts": {
    "client": "vite",
    "server": "json-server --watch db.json --port 3000",
    "dev": "concurrently \"npm run client\" \"npm run server\""
  }
}
```

---
## Test credentials

Administrator:

```txt
admin@test.com
123456
```

User:

```txt
user@test.com
123456
```

---

## Base features included

- Functional login
- API consumption through JSON Server
- Session persistence with LocalStorage
- Logout
- SPA Router
- Basic route protection
- Reusable sidebar
- Custom 404 page
- TailwindCSS configuration
- Vite Settings
---

## Módulos pendientes para desarrollar

Los coders deberán implementar:

- CRUD de reservas
- CRUD de espacios
- Gestión de roles
- Guards avanzados
- Validaciones de permisos
- Dashboard administrativo
- Estadísticas
- Filtros y búsquedas
- Notificaciones
- Reglas de negocio

---

