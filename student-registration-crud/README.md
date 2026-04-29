# Student Registration CRUD Application

A full-stack Student Registration CRUD system built with **Node.js**, **Express**, **MongoDB**, and **React.js**.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Troubleshooting](#troubleshooting)
- [Deployment](#deployment)
- [License](#license)

## ✨ Features

- ✅ Create new student registrations
- ✅ Read/View all students with details
- ✅ Update existing student information
- ✅ Delete student records
- ✅ Form validation on frontend and backend
- ✅ Responsive UI design
- ✅ Real-time success/error messages
- ✅ MongoDB data persistence
- ✅ RESTful API backend

## 📁 Project Structure

```
student-registration-crud/
├── backend/                 # Express.js API server
│   ├── models/
│   │   └── Student.js       # MongoDB Student schema
│   ├── routes/
│   │   └── studentRoutes.js # CRUD endpoints
│   ├── server.js            # Main server file
│   ├── package.json
│   └── .env.example         # Environment variables template
│
├── frontend/                # React.js application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.js
│   │   │   ├── StudentList.js
│   │   │   └── *.css
│   │   ├── App.js
│   │   ├── index.js
│   │   └── *.css
│   └── package.json
│
└── README.md
```

## 📦 Prerequisites

Before you begin, ensure you have the following installed on your machine:

### 1. **Node.js & npm**
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```
   - Required version: Node.js 14+ (16+ recommended)

### 2. **MongoDB**
   
   **Option A: Local MongoDB (Recommended for Development)**
   - Download from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
   - Install and start MongoDB service
   - Verify it's running (default port: 27017)

   **Option B: MongoDB Atlas (Cloud Database)**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a free account and cluster
   - Get your connection URI (format: `mongodb+srv://username:password@cluster.mongodb.net/database`)

### 3. **Git** (Optional, for cloning)
   - Download from [git-scm.com](https://git-scm.com/)

---

## 🚀 Installation & Setup

### Step 1: Download/Clone the Project

**Option A: Download as ZIP**
- Click "Code" → "Download ZIP" on GitHub
- Extract the ZIP file to your desired location

**Option B: Clone with Git**
```bash
git clone https://github.com/your-username/student-registration-crud.git
cd student-registration-crud
```

### Step 2: Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install: Express, Mongoose, CORS, dotenv, and body-parser

3. **Create environment file:**
   ```bash
   # On Windows
   copy .env.example .env
   
   # On macOS/Linux
   cp .env.example .env
   ```

4. **Configure `.env` file** (edit with your favorite text editor):
   ```
   MONGODB_URI=mongodb://localhost:27017/student_registration
   PORT=5000
   NODE_ENV=development
   ```
   
   **If using MongoDB Atlas**, replace `MONGODB_URI` with:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student_registration
   ```

### Step 3: Frontend Setup

1. **Navigate to frontend folder** (open a NEW terminal/command prompt):
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install: React, React-DOM, Axios, and React-scripts

---

## ⚙️ Running the Application

### Start Backend Server

From the `backend` folder:

```bash
npm run dev
```

**Expected output:**
```
Server is running on port 5000
MongoDB connected
```

> **Note:** Keep this terminal running. Use `npm start` for production mode.

### Start Frontend Server

From the `frontend` folder (in a NEW terminal):

```bash
npm start
```

**Expected output:**
```
Compiled successfully!
You can now view student-registration-frontend in the browser.
Local: http://localhost:3000
```

The application will automatically open in your default browser at **`http://localhost:3000`**

### Access the Application

- **Frontend UI:** [http://localhost:3000](http://localhost:3000)
- **Backend API:** [http://localhost:5000/api/students](http://localhost:5000/api/students)

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api/students
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Create a new student |
| GET | `/` | Get all students |
| GET | `/:id` | Get a specific student |
| PUT | `/:id` | Update a student |
| DELETE | `/:id` | Delete a student |

### Example Request (Create Student)

```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "enrollmentNumber": "ENR001",
    "course": "Computer Science",
    "semester": 1,
    "dateOfBirth": "2003-05-15",
    "address": "123 Main St"
  }'
```

---

## 🐛 Troubleshooting

### Issue: "MongoDB connection error"
**Solution:**
- Ensure MongoDB is running (check Services on Windows)
- Verify `MONGODB_URI` in `.env` is correct
- If using MongoDB Atlas, check internet connection and whitelist IP

### Issue: "Port 3000/5000 already in use"
**Solution:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### Issue: "npm: command not found"
**Solution:**
- Node.js not installed properly
- Restart your terminal/command prompt
- Reinstall Node.js from [nodejs.org](https://nodejs.org/)

### Issue: Frontend can't connect to backend
**Solution:**
- Verify backend is running on port 5000
- Check that `proxy` in `frontend/package.json` is set to `http://localhost:5000`
- Clear browser cache (Ctrl+Shift+Del)

---

## 🌐 Deployment

### Deploy Backend

**Recommended Platforms:** Render, Railway, Heroku

Example for Render:
1. Push code to GitHub
2. Connect Render to repository
3. Set `MONGODB_URI` environment variable
4. Deploy

### Deploy Frontend

**Recommended Platforms:** Netlify, Vercel, GitHub Pages

Example for Netlify:
1. Run `npm run build` in frontend folder
2. Deploy the `build/` folder
3. Update API calls to point to deployed backend URL

---

## 📝 License

MIT License - Feel free to use this project for learning and development.

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit pull requests.

## 📧 Support

For issues or questions, please open an issue on GitHub or contact the maintainers.

---

**Happy Coding! 🎉**
