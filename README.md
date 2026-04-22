# 🚌 Bus Reservation System (MERN Stack)

A full-stack Bus Reservation System built using the MERN stack (MongoDB, Express.js, React, Node.js). It allows users to search buses, select seats, and book tickets online with secure authentication and payment validation.

---

## 🚀 Features

* User Registration & Login (JWT Authentication)
* Bus Search and Listing
* Seat Selection with Conflict Checking
* Ticket Booking & Status Management
* Payment UTR Duplicate Validation
* Admin Data Management (Users, Buses, Bookings)
* System Health & Statistics APIs
* Automatic Bus Data Seeding

---

## 🛠️ Tech Stack

* **Frontend:** React, Vite
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Authentication:** JWT

---

## 📁 Project Structure

bus/
├── client/            # React frontend
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── server/            # Node.js backend
│   ├── data/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── index.js
│   │   └── seed.js
│   ├── .env.example
│   └── package.json
│
└── README.md

---

## ⚙️ Prerequisites

* Node.js
* npm
* MongoDB (local or cloud)

---

## 📦 Installation

### 1. Clone the repository

git clone https://github.com/Kalyan-23/BusReservationSystem.git
cd BusReservationSystem

### 2. Install dependencies

npm run install:all

---

## 🔑 Environment Variables

Create a `.env` file inside the `server` folder:

cd server
copy .env.example .env

---

## ▶️ Run the Project

### Run both frontend and backend

npm run dev

### Run frontend only

npm run client

### Run backend only

npm run server

---

## 🌐 URLs

* Frontend → http://localhost:5173
* Backend → http://localhost:5000
* Health Check → http://localhost:5000/api/health

---

## 📡 API Endpoints

### System

GET /api/health → Check API status
GET /api/stats → View statistics
GET /api/snapshot → Full data snapshot

### Authentication

POST /api/auth/register → Register user
POST /api/auth/login → Login
POST /api/auth/admin-login → Admin login
GET /api/auth/me → Current user

### Bookings

POST /api/bookings → Create booking
PATCH /api/bookings/:id/status → Update status

### Payments

GET /api/payments/utr/:utr → Check UTR

---

## 📝 Notes

* Default bus data is added automatically when the server starts
* JWT token is required for protected routes
* `.env` file is not included in GitHub
* `node_modules` should not be uploaded

---

## 🔮 Future Improvements

* Online Payment Integration
* Seat Layout UI
* Booking History
* Notifications (Email/SMS)

---

## 👨‍💻 Author

Kalyan
GitHub: https://github.com/Kalyan-23

---

⭐ Star this repository if you like it!
