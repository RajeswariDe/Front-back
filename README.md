# 🚀 User Manager App

A simple **full-stack web application** that allows users to **add, view, and delete users** using a React frontend and Node.js backend.

---

## 📌 Tech Stack

* **Frontend:** React, Axios
* **Backend:** Node.js, Express
* **API Testing:** Postman
* **Version Control:** Git & GitHub

---

## ✨ Features

* ➕ Add a new user
* 📋 View all users
* ❌ Delete a user
* 🔄 Real-time UI updates
* 🌐 REST API integration

---

## 📁 Project Structure

```
Front-back/
├── frontend/        # React application
│   ├── src/
│   └── package.json
├── backend/         # Express server
│   ├── index.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/RajeswariDe/Front-back.git
cd Front-back
```

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
node index.js
```

👉 Backend runs on:

```
http://localhost:5000
```

---

### 3️⃣ Setup Frontend

```bash
cd frontend
npm install
npm start
```

👉 Frontend runs on:

```
http://localhost:3000
```

(or 3001/3002 if port is busy)

---

## 🌐 API Endpoints

| Method | Endpoint   | Description     |
| ------ | ---------- | --------------- |
| GET    | /users     | Fetch all users |
| POST   | /users     | Add new user    |
| DELETE | /users/:id | Delete a user   |

---

## 🧪 Example API Request (POST)

```json
{
  "name": "Rajeswari"
}
```

---

## ⚠️ Notes

* Backend uses **in-memory storage**, so data resets on restart
* Ensure backend is running before starting frontend
* Make sure ports (3000 & 5000) are available

---

## 🎯 Learning Outcomes

This project demonstrates:

* React state management (`useState`, `useEffect`)
* REST API integration
* CRUD operations
* Frontend-backend communication
* Basic full-stack architecture

---

## 🚀 Future Improvements

* ✏️ Edit user functionality
* 🔍 Search & filter users
* 💾 Database integration (MongoDB / MySQL)
* 🎨 Enhanced UI/UX

---

## 👩‍💻 Author

**Rajeswari De**
GitHub: https://github.com/RajeswariDe

---

⭐ If you like this project, feel free to star the repo!
