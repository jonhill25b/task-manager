# TASK_ENGINE: Secure Full-Stack Task Management System

A production-ready, full-stack task management application engineered with explicit user identity controls, secure session token distribution, and complete database CRUD operations. This system demonstrates a locked-down data pipeline designed to prevent unauthorized endpoint traversal.

---

## 💻 Tech Stack & Architecture

- **Frontend Interface:** React (Vite), Axios Transit Engine
- **Styling Pipeline:** Tailwind CSS v4 (Sleek, dark industrial aesthetic)
- **Backend Architecture:** Node.js, Express.js REST API
- **Database Layer:** MongoDB Atlas (Mongoose ODM) / Database Core
- **Identity & Protection:** JSON Web Tokens (JWT), Cryptographic Password Hashing (bcrypt)
- **Deployment Platform:** Render (Web Service & Static Site architecture)

---

## 🛡️ Identity Management & Security Specifications

- **Token-Authenticated Sessions:** Implements standard JSON Web Tokens (JWT) issued securely upon validation, protecting sensitive create, read, update, and delete endpoints from public access.
- **Cryptographic Hashing:** Enforces industry-standard password salting and hashing protocols on the backend core before commit cycles, ensuring raw credentials are never stored in plain text.
- **Strict Route Guards:** Reusable backend middleware interceptors audit incoming network requests, instantly dropping traffic attempting unauthorized cross-user data manipulation.

---

## 📂 Repository File Blueprint

```text
task-manager/
├── server/                  # Protected Backend Core
│   ├── models/              # Database schema data blueprints
│   ├── middleware/          # Security interceptors and route guards
│   ├── routes/              # Explicit API route mappings
│   ├── server.js            # Node/Express runtime initialization
│   └── .env                 # Protected environment key variables
├── client/                  # Frontend User Interface
│   ├── src/
│   │   ├── components/      # Authentication card forms and task grids
│   │   ├── App.jsx          # Stateful session flow initialization
│   │   └── index.css        # Tailwind v4 master compilation stylesheet
│   └── vite.config.js       # Bundler parameters
```

---

## 🌐 Live Production Access & Features

The live application is fully deployed and accessible via the web.

- **Production Deployment Link:** [View Live Task Interface](https://task-manager-1-8zfg.onrender.com)

### Key Functional Systems:
- **Secure Authentication Portal:** User sign-up and login workflows mapped directly to secure JWT issuance mechanics.
- **Stateful CRUD Dashboard:** Fully active task control panels enabling users to initialize, modify, filter, and purge data in real-time.
- **Responsive Layout Grid:** A fluid UI built to adapt seamlessly across desktop monitors, tablet displays, and mobile screens.

---

## 🚀 Local Installation & Deployment

To clone this repository and run the complete development pipeline locally, execute the following commands in your CLI:

### 1. Clone the Infrastructure
git clone https://github.com/jonhill25b/Task-Manager.git
cd Task-Manager

### 2. Configure Local Security Variables
Create a file named `.env` inside your `server/` directory and configure your network properties:
PORT=5000
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_custom_cryptographic_secret

### 3. Initialize the Backend Core
cd server
npm install
node server.js
*The server will boot and listen on port 5000.*

### 4. Initialize the Frontend Interface
Open a second terminal window at the project root:
cd client
npm install
npm run dev
*The frontend compiler will mount the workspace at http://localhost:5173.*

---

## 🛠️ Production Build Pipeline Settings

When building in cloud containers like Render, the application uses the following specifications:
- **Backend Build Command:** npm install (Root Directory: server)
- **Backend Start Command:** node server.js
- **Frontend Build Command:** npm run build (Root Directory: client)
- **Frontend Publish Directory:** dist

---

## 📝 Document Version Control
- **Current Release:** 1.0.0
- **Author:** Jonathan Hill
- **Focus:** Applying secure identity logic, structural data integrity, and professional API architecture to corporate software development roles.