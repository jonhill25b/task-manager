# Task Engine — Full-Stack Task Management System

A production-ready task management application built with the MERN stack (MongoDB, Express, React, Node.js). Features JWT-based authentication, full CRUD operations, and a responsive dark/light UI.

**Live Demo:** [https://task-manager-1-8zfg.onrender.com](https://task-manager-1-8zfg.onrender.com)

## About

Task Engine is a secure, full-stack task management platform demonstrating production-quality development practices. Users can register, log in, and manage their own tasks with status tracking (Todo, In Progress, Completed). Each user's data is isolated — users can only see and modify their own tasks.

Built as a portfolio project to showcase JWT authentication, middleware-based route protection, MongoDB with Mongoose ODM, and a React SPA with Tailwind CSS and theme persistence.

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development](#local-development)
  - [Production Deployment](#production-deployment)
- [Default Accounts](#default-accounts)
- [API Reference](#api-reference)
  - [Authentication](#authentication)
  - [Tasks](#tasks)
  - [Health Check](#health-check)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [License](#license)

---

## Features

- **Authentication** — Register and login with bcrypt-hashed passwords and JWT tokens
- **Task CRUD** — Create, read, update, and delete tasks with status tracking
- **Status Cycling** — Click status badge to cycle: Todo → In Progress → Completed → Todo
- **Data Isolation** — Users can only access their own tasks (enforced at middleware and controller levels)
- **Light/Dark Mode** — Toggle between themes with localStorage persistence
- **Responsive UI** — Mobile-friendly layout with hamburger menu and stacked grid on small screens
- **Input Validation** — Zod schemas on both register and login endpoints

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 |
| **Backend** | Node.js, Express 5 |
| **Database** | MongoDB Atlas, Mongoose ODM |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Validation** | Zod |
| **HTTP Client** | Axios |
| **Deployment** | Render (Web Service + Static Site) |

---

## Architecture

### Backend (Express + Mongoose)

```
Client Request
      │
  Express Router
      │
  Middleware (auth → verify JWT → attach req.user)
      │
  Controller (business logic + ownership checks)
      │
  Mongoose Model → MongoDB Atlas
```

- **Middleware-first auth** — `authMiddleware` extracts and verifies the JWT from the `Authorization: Bearer` header, attaching `req.user` with `{ id, username }`.
- **Controller-level ownership** — Task controllers verify `task.user === req.user.id` before allowing updates or deletes, ensuring users can only modify their own data.

### Frontend (React SPA)

- JWT stored in `localStorage` under `task_token`, user data under `task_user`
- `AuthProvider` context exposes `user`, `token`, `login()`, `logout()` to all components
- `ProtectedRoute` guard redirects unauthenticated users to `/login`
- `ThemeProvider` context manages light/dark toggle with `localStorage` persistence
- API base URL configured via `import.meta.env.VITE_API_URL`

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm**
- **MongoDB Atlas** account (free tier) or local MongoDB instance

### Local Development

**1. Clone and install:**

```bash
git clone https://github.com/jonhill25b/Task-Manager.git
cd Task-Manager

# Install server dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

**2. Configure environment variables:**

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=change...
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

See `server/.env.example` and `client/.env.example` for reference.

**3. Seed the database:**

```bash
cd server
npm run seed
```

This creates a demo user (`demo@local.dev` / `password123`) with 5 sample tasks.

**4. Start the app:**

```bash
# Terminal 1 — Start the backend
cd server
npm run dev

# Terminal 2 — Start the frontend
cd client
npm run dev
```

Open **http://localhost:5173** in your browser.

### Production Deployment

Deployed to **Render** as a Web Service (backend) + Static Site (frontend).

**Backend (Web Service):**
1. Create a new Web Service on Render, connect your GitHub repo
2. Set root directory to `server/`
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`

**Frontend (Static Site):**
1. Create a new Static Site on Render
2. Set root directory to `client/`
3. Build Command: `npm run build`
4. Publish Directory: `dist`

---

## Default Accounts

After running `npm run seed`, the following account is available:

| Email | Password | Tasks |
|---|---|---|
| `demo@local.dev` | `password123` | 5 sample tasks |

---

## API Reference

All endpoints are prefixed with `/api`. Authenticated endpoints require an `Authorization: Bearer <token>` header.

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register. Body: `{ username, email, password }` |
| POST | `/api/auth/login` | Public | Login. Body: `{ email, password }` |

**Login Response:**
```json
{
  "token": "eyJhbG...",
  "user": { "id": "...", "username": "demo", "email": "demo@local.dev" }
}
```

### Tasks

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/tasks` | Authenticated | List all tasks for logged-in user |
| POST | `/api/tasks` | Authenticated | Create task. Body: `{ title, description?, status?, dueDate? }` |
| PUT | `/api/tasks/:id` | Authenticated | Update task (owner only). Body: `{ title?, description?, status?, dueDate? }` |
| DELETE | `/api/tasks/:id` | Authenticated | Delete task (owner only) |

### Health Check

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/health` | Public | Returns `{ status: "...", timestamp }` |

---

## Project Structure

```
Task-Manager/
├── server/
│   ├── models/
│   │   ├── user.js              # User schema (username, email, password)
│   │   └── task.js              # Task schema (user, title, description, status, dueDate)
│   ├── middleware/
│   │   └── authMiddleware.js    # JWT verification, attaches req.user
│   ├── routes/
│   │   ├── auth.js              # POST /register, POST /login (with Zod validation)
│   │   └── tasks.js             # Task CRUD with ownership checks (with Zod validation)
│   ├── seed.js                  # Database seeder (demo user + 5 tasks)
│   ├── server.js                # Express app, MongoDB connection, route mounting
│   ├── .env                     # Environment variables (not committed)
│   ├── .env.example             # Environment variable reference
│   └── package.json
├── client/
│   ├── src/
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # Auth state, JWT storage, login/logout
│   │   │   └── ThemeContext.jsx  # Theme state, localStorage, toggle
│   │   ├── pages/
│   │   │   ├── Login.jsx         # Login form
│   │   │   ├── Register.jsx      # Registration form
│   │   │   └── Dashboard.jsx     # Task list, create form, status toggle, delete
│   │   ├── App.jsx               # Router, protected routes, header with theme toggle
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Tailwind import, dark mode variant
│   ├── .env                     # API URL (not committed)
│   ├── .env.example             # API URL reference
│   ├── vite.config.js           # Vite configuration
│   ├── tailwind.config.js       # Tailwind configuration
│   └── package.json
└── README.md
```

---

## Scripts

### Server

| Command | Description |
|---|---|
| `npm run dev` | Start backend with nodemon (hot reload) |
| `npm start` | Start backend (production) |
| `npm run seed` | Seed database with demo user and tasks |

### Client

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR at localhost:5173 |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## License

MIT
