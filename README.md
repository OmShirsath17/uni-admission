# 🎓 UniAdmit — University Admission Portal (MERN Stack)

A full-stack web application for managing university student admissions, built with MongoDB, Express.js, React.js, and Node.js.

---

## 📁 Project Structure

```
uni-admission/
├── backend/                   # Node.js + Express API
│   ├── models/
│   │   ├── User.js            # Employee schema (empid, name, email, password)
│   │   └── Student.js         # Student schema (id, name, addr, stream, year)
│   ├── routes/
│   │   ├── auth.js            # POST /api/auth/login, GET /api/auth/me
│   │   └── students.js        # GET, POST, DELETE /api/students
│   ├── middleware/
│   │   └── auth.js            # JWT protect middleware
│   ├── server.js              # Express app + MongoDB connection
│   ├── seed.js                # Seed 3 employees + 5 students
│   └── .env                   # Environment variables
│
└── frontend/                  # React.js app
    └── src/
        ├── context/
        │   └── AuthContext.js # Auth state + axios token injection
        ├── pages/
        │   ├── LoginPage.js   # Employee sign-in
        │   └── DashboardPage.js # Main dashboard with all features
        └── App.js             # Router + Protected routes
```

---

## 🗄️ Database Collections

### `users` Collection
| Field    | Type   | Description              |
|----------|--------|--------------------------|
| empid    | String | Unique employee ID        |
| name     | String | Full name                 |
| email    | String | Login email (unique)      |
| password | String | Bcrypt hashed password    |

### `students` Collection
| Field    | Type     | Description                    |
|----------|----------|--------------------------------|
| _id      | ObjectId | Auto-generated MongoDB ID      |
| name     | String   | Student full name               |
| addr     | String   | Student address                 |
| stream   | String   | Academic stream                 |
| year     | Number   | Current year (1–5)              |
| addedBy  | ObjectId | Reference to User who added     |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally on port 27017
  - Install: https://www.mongodb.com/try/download/community
  - Start: `mongod` (or via MongoDB Compass)

---

### Step 1: Clone and install dependencies

```bash
# Install root + backend + frontend dependencies
cd uni-admission
npm run install:all
```

Or manually:
```bash
cd backend && npm install
cd ../frontend && npm install
```

---

### Step 2: Configure environment

Edit `backend/.env` if needed:
```env
MONGO_URI=mongodb://localhost:27017/university_admission
JWT_SECRET=uni_super_secret_key_2024
PORT=5000
```

---

### Step 3: Seed the database

```bash
npm run seed
# or: cd backend && npm run seed
```

This creates **3 employees** and **5 students**.

---

### Step 4: Start the application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server starts at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm start
# App opens at http://localhost:3000
```

Or run both at once from root:
```bash
npm install -g concurrently
npm run dev
```

---

## 🔐 Login Credentials (after seeding)

| Employee ID | Name              | Email                          | Password    |
|-------------|-------------------|--------------------------------|-------------|
| EMP001      | Dr. Rajesh Sharma | rajesh.sharma@university.edu   | password123 |
| EMP002      | Prof. Anita Desai | anita.desai@university.edu     | password123 |
| EMP003      | Mr. Vikram Patel  | vikram.patel@university.edu    | password123 |

---

## ✨ Features

| Feature                          | Status |
|----------------------------------|--------|
| Employee Sign In (JWT Auth)      | ✅     |
| Protected Routes                 | ✅     |
| Add Student (with form)          | ✅     |
| View All Students (table)        | ✅     |
| Delete Student (with modal)      | ✅     |
| Search / Filter Students         | ✅     |
| Stats Dashboard                  | ✅     |
| Responsive Design                | ✅     |
| 3 Pre-seeded Employees           | ✅     |
| 5 Pre-seeded Students            | ✅     |

---

## 🌐 API Endpoints

| Method | Endpoint              | Auth | Description           |
|--------|-----------------------|------|-----------------------|
| POST   | /api/auth/login       | ❌   | Employee login        |
| GET    | /api/auth/me          | ✅   | Get current user      |
| GET    | /api/students         | ✅   | Get all students      |
| POST   | /api/students         | ✅   | Add new student       |
| DELETE | /api/students/:id     | ✅   | Delete student        |

---

## 🛠️ Tech Stack

- **MongoDB** — NoSQL database
- **Express.js** — REST API framework
- **React.js** — Frontend SPA
- **Node.js** — JavaScript runtime
- **JWT** — Authentication tokens
- **bcryptjs** — Password hashing
- **react-router-dom** — Client-side routing
- **react-hot-toast** — Notifications
- **axios** — HTTP client
