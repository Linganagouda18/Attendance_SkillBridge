6625abc1234def567890abcd - Insti ID , Session ID (For ref)


# SkillBridge Attendance Management System

A full-stack attendance management system built as part of a take-home assignment for the Full Stack Developer Intern role.

---

## 🚀 Live URLs

Frontend: http://localhost:5173  
Backend: http://localhost:5000  


---

## 👥 Test Accounts

| Role | Email | Password |
|------|------|---------|
| Student | Student1@gmail.com | Student1 |
| Trainer | Trainer1@gmail.com | Trainer1 |
| Institution | Inst1@gmail.com | Inst1 |
| Manager | Manager1@gmail.com | Manager1 |
| Officer | Officer1@gmail.com | Officer1 |

---

## ⚙️ Tech Stack

Although the assignment recommended PostgreSQL + Clerk, I used:

| Layer | Used | Why |
|------|------|-----|
| Frontend | React (Vite) + Tailwind CSS | Fast development, simple UI |
| Backend | Node.js + Express | REST API flexibility |
| Database | MongoDB (Mongoose) | Easy schema iteration |
| Auth | JWT-based authentication | Lightweight & custom control |
| API | REST APIs | Simple and scalable |

---

## 🧠 System Design

Entities implemented:

- Users (role-based)
- Batches
- Sessions
- Attendance

Relationship flow:

Institution → Batch → Session → Attendance

---

## 🔐 Role-Based Features

### 👨‍🎓 Student
- View sessions
- Mark attendance

### 👨‍🏫 Trainer
- Create batches
- Create sessions
- View attendance per session

### 🏫 Institution
- (Partial) View batches

### 📊 Manager
- View attendance summary (Present / Absent / Late)

### 👁 Monitoring Officer
- (Planned) Read-only dashboard 

---

## 🔌 API Endpoints

### Batches
- POST /api/batches
- GET /api/batches

### Sessions
- POST /api/sessions
- GET /api/sessions

### Attendance
- POST /api/attendance/mark
- GET /api/attendance/:sessionId

### Summary
- GET /api/institutions/:id/summary

---

## 🖥️ Frontend Features

- Role-based login routing
- Dashboard per role
- Session creation UI
- Attendance marking UI
- Attendance table view
- Summary cards (Manager)

---

## 🧪 How to Run Locally

### Backend

```bash
cd backend
npm install
npm run dev


cd frontend
npm install
npm run dev

---

## Deployment

This repo is configured for:

- Frontend on Vercel
- Backend API on Render

### 1. Deploy Backend on Render

Create a new Render Blueprint from this repository. Render will use `render.yaml` and deploy the `backend` folder as a Node web service.

Set these Render environment variables:

```bash
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=https://your-vercel-app.vercel.app
```

After deployment, verify:

```bash
https://your-render-service.onrender.com/api/health
```

### 2. Deploy Frontend on Vercel

Import this repository in Vercel. The root `vercel.json` builds the `frontend` app and serves `frontend/dist`.

Set this Vercel environment variable:

```bash
VITE_API_BASE_URL=https://your-render-service.onrender.com/api
```

Redeploy the frontend after adding the final Render backend URL.
