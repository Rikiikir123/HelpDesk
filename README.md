# HelpDesk — IT Support Ticketing System

A full-stack web application for managing IT support requests. Clients can open tickets and track conversations with IT staff; administrators oversee users, assignments, and system metrics. Built as a university project (SIS III) and deployed on faculty student servers.

**Live application:** [http://88.200.63.148:30177](http://88.200.63.148:30177)

---

## Demo Video

[![HelpDesk Demo](https://img.youtube.com/vi/MfF-HLhQD08/maxresdefault.jpg)](https://youtu.be/MfF-HLhQD08)

> [Watch the full walkthrough on YouTube](https://youtu.be/MfF-HLhQD08)

---

## Overview

HelpDesk replaces informal email or chat support with a structured ticketing workflow. When a client submits a request, the system automatically assigns it to an IT staff member, tracks status from open to closed, and supports threaded comments, file attachments, and post-resolution ratings.

The application serves three distinct user roles — **Client**, **IT Staff**, and **Admin** — each with a dedicated dashboard and permissions. Authentication is handled on the frontend via `localStorage`, with role-based route protection in React.

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 19, React Router, Vite |
| **Backend** | Node.js, Express 5 |
| **Database** | MySQL (mysql2 connection pool) |
| **File uploads** | Multer (disk storage) |
| **Deployment** | Student server, PM2 process manager |
| **Styling** | Custom CSS, responsive layout |

---

## Features

### Client
- Register and log in
- View personal ticket dashboard
- Create tickets with category, description, optional notes, and file attachments
- Follow ticket conversations in a chat-style UI
- Attach files to replies
- Close resolved tickets
- Rate closed tickets (1–5 stars + optional comment)
- Edit profile

### IT Staff
- Dashboard of tickets assigned to the logged-in staff member
- Filter and search assigned tickets
- View resolved/closed tickets with client ratings
- Reply to tickets and attach files
- Mark tickets as closed

### Admin
- Dashboard with system statistics (tickets, users, staff, average rating)
- Manage users — change roles, delete accounts
- View all tickets with search, status filter, and date sorting
- Reassign tickets to any IT staff member

### General
- Role-aware navigation and sidebars
- Support page
- Mobile-responsive layout
- Static file serving for uploaded attachments

---

## How to Try It

This project is designed and deployed on **faculty student servers** with a **shared MySQL database** on that infrastructure. That is the intended way to evaluate it.

### Option 1 — Use the live deployment (recommended)

1. Open [http://88.200.63.148:30177](http://88.200.63.148:30177)
2. Register a new **client** account, or log in with credentials provided by the author
3. Walk through the flows below

**Suggested test flow (Client):**
1. Register → log in → redirected to client dashboard
2. Create a ticket (pick a category, add description, optionally attach a file)
3. Open the ticket → send a reply → verify comment appears on the right (your messages)
4. Close the ticket → submit a star rating

**Suggested test flow (IT Staff / Admin):**
- Use accounts with `it_staff` or `admin` role (created in the database or promoted via admin panel)
- IT staff: check assigned tickets on `/it-dashboard`, reply, close tickets
- Admin: visit `/admin-dashboard`, manage users, reassign tickets on `/admin-tickets`

### Option 2 — Watch the demo video

The [YouTube walkthrough](https://youtu.be/MfF-HLhQD08) demonstrates the main features and user flows without requiring server access.

### Option 3 — Test the API with Postman

If the live site is reachable, you can test the REST API directly:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a client |
| `POST` | `/api/auth/login` | Log in |
| `GET` | `/api/tickets?user_id={id}` | Client tickets |
| `GET` | `/api/tickets?assigned_to={id}` | IT staff tickets |
| `POST` | `/api/tickets` | Create ticket |
| `GET` | `/api/tickets/:id` | Ticket detail + comments + attachments |
| `POST` | `/api/tickets/:id/comments` | Add comment |
| `POST` | `/api/tickets/:id/attachments` | Upload file (FormData) |
| `PUT` | `/api/tickets/:id/close` | Close ticket |
| `POST` | `/api/tickets/:id/rating` | Submit rating |
| `GET` | `/api/admin/stats` | Admin statistics |
| `GET` | `/api/admin/users` | All users |
| `PUT` | `/api/admin/tickets/:id/assign` | Reassign ticket |

### Running locally (advanced)

Local setup requires your own MySQL instance with the project schema and a `backend/.env` file. The app is not configured for a portable/local database out of the box.

```env
DB_HOST=localhost
DB_USER=your_user
DB_PASS=your_password
DB_DATABASE=your_database
```

```bash
# Backend
cd backend
npm install
node index.js

# Frontend (separate terminal — development)
cd frontend
npm install
npm run dev

# Or build and serve from backend (production-style)
cd frontend
npm run build
# Backend serves frontend/dist automatically on port 30177
```

> **Note:** Frontend API calls currently point to the deployed server URL. For fully local development, those fetch URLs would need to be changed to `http://localhost:30177`.

---

## Architecture

```
Browser (React SPA)
       │
       ▼  fetch / REST API
Express Server (port 30177)
       ├── /api/auth      → registration, login, profile
       ├── /api/tickets   → tickets, comments, attachments, ratings
       ├── /api/admin     → stats, users, reassignment
       ├── /uploads       → static file serving (attachments)
       └── /*             → React build (frontend/dist)
       │
       ▼
MySQL Database
```

**Ticket creation flow:** Client submits ticket (JSON) → server inserts row and auto-assigns random IT staff → client uploads attachments separately (FormData + Multer) → files saved to `backend/uploads/`, metadata in `attachment` table.

**Auth model:** Login returns user object stored in `localStorage`. `ProtectedRoute` guards pages by role on the frontend. API routes do not enforce server-side session validation (course-project scope).

---

## Project Structure

```
HelpDesk/
├── backend/
│   ├── config/
│   │   ├── dbConn.js          # MySQL connection pool
│   │   └── upload.js          # Multer file upload config
│   ├── routes/
│   │   ├── auth.js            # Register, login, profile
│   │   ├── tickets.routes.js  # Tickets, comments, attachments, ratings
│   │   └── admin.routes.js    # Admin stats, users, reassignment
│   ├── uploads/               # Uploaded files (gitignored)
│   ├── index.js               # Express entry point
│   └── package.json
│
├── frontend/
│   ├── dist/                  # Production build (served by backend)
│   ├── src/
│   │   ├── components/        # Navbar, sidebars, TicketCard, CommentBubble, etc.
│   │   ├── pages/             # Login, dashboards, CreateTicket, TicketDetail, admin pages
│   │   ├── styles/
│   │   │   └── responsive.css # Shared mobile breakpoints
│   │   ├── App.jsx            # Routes and role-based protection
│   │   └── main.jsx           # React entry point
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## Deployment

The app runs on the student server via PM2:

```bash
cd frontend && npm run build
pm2 restart helpdesk
```

The Express server listens on **port 30177** and serves both the API and the built React frontend from a single process.

---

## Author

**Riki Simonov** — SIS III project, University of Primorska (FAMNIT)

---

## License

This project was developed for academic purposes.
