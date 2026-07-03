# HelpDesk — IT Support Ticketing System

A full-stack web application for managing IT support requests. Clients can open tickets and track conversations with IT staff; administrators oversee users, assignments, and system metrics. Built as a university project (SIS III) at the University of Primorska (FAMNIT).

---

## Demo Video

The best way to see the application in action is the recorded walkthrough:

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

## Running Locally

The application requires a **MySQL database** with the project schema. Create a `backend/.env` file with your connection details:

```env
DB_HOST=localhost
DB_USER=your_user
DB_PASS=your_password
DB_DATABASE=your_database
```

### Install and start

```bash
# Backend
cd backend
npm install
node index.js

# Frontend — development mode (separate terminal)
cd frontend
npm install
npm run dev
```

### Production-style (single server)

Build the frontend and let Express serve it:

```bash
cd frontend
npm install
npm run build

cd ../backend
npm install
node index.js
```

The server listens on **port 30177** and serves both the REST API and the React build from `frontend/dist`.

> **Note:** Frontend fetch calls currently use an absolute server URL. For local use, update them to `http://localhost:30177` (or use relative paths such as `/api/...`).

### Database setup

Import the project schema into your MySQL database before starting the app. You will also need at least one `it_staff` and optionally an `admin` user in the `user` table to exercise all roles (new registrations default to `client`).

---

## API Reference

When running locally, endpoints are available at `http://localhost:30177`:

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

These can also be exercised with Postman or a similar HTTP client against a locally running instance.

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

## Author

**Riki Simonov** — SIS III project, University of Primorska (FAMNIT)

---

## License

This project was developed for academic purposes.
