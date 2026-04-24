# Experiment 10 — CRUD Operations on MongoDB using Node.js + Express.js

## 🎯 Objective

- Build REST APIs using Node.js and Express.js
- Connect backend with MongoDB database
- Perform **Create, Read, Update, Delete** operations
- Test APIs using Postman / Browser
- Understand backend routing and controllers

## 💻 Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | JavaScript Runtime |
| Express.js | Web Framework / REST API |
| MongoDB | NoSQL Database |
| Mongoose | MongoDB ODM (Object Data Modeling) |
| CORS | Cross-Origin Resource Sharing |
| Nodemon | Auto-restart dev server |

## 📁 Project Structure

```
experiment10/
├── server.js               # Express server entry point
├── models/
│   └── Student.js          # Mongoose schema & model
├── routes/
│   └── studentRoutes.js    # CRUD route handlers
├── public/
│   ├── index.html          # Frontend UI
│   ├── styles.css          # Styling
│   └── app.js              # Client-side JS
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

```bash
cd experiment10
npm install
```

### Prerequisites
- **Node.js** (v16+) installed
- **MongoDB** running locally on port 27017

### Start MongoDB
```bash
mongod
```

### Start Server
```bash
npm run dev
# or
nodemon server.js
```

Server runs on: **http://localhost:5000**

## 🧪 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/students` | Create a new student |
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students/:id` | Get student by ID |
| `PUT` | `/api/students/:id` | Update student by ID |
| `DELETE` | `/api/students/:id` | Delete student by ID |

## 🧪 API Testing (Postman)

### Create Record
```
POST http://localhost:5000/api/students
Content-Type: application/json

{
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "course": "BCA"
}
```

### Get All Records
```
GET http://localhost:5000/api/students
```

### Get Single Record
```
GET http://localhost:5000/api/students/<id>
```

### Update Record
```
PUT http://localhost:5000/api/students/<id>
Content-Type: application/json

{
  "name": "Rahul Updated",
  "course": "MCA"
}
```

### Delete Record
```
DELETE http://localhost:5000/api/students/<id>
```

## 📘 Explanation

- **Node.js** and **Express.js** used as backend framework
- **MongoDB** stores student records in `collegeDB` database
- **Mongoose** provides schema validation and ODM layer
- CRUD operations implemented as RESTful APIs
- Frontend UI built with vanilla HTML/CSS/JS
- Tested using Postman and browser

## 🧩 Features

1. **Create Record** — Add new student (name, email, course)
2. **Read Records** — Fetch all records or single by ID
3. **Update Record** — Modify existing data using ID
4. **Delete Record** — Remove record using ID
5. **Search** — Filter records by name, email, or course
6. **Modern UI** — Dark glassmorphism design with animations
