# Bus Reservation System

A MERN stack bus reservation application for managing buses, users, bookings, payments, and seat availability. The project includes a React/Vite frontend and an Express/MongoDB backend API.

## Features

- User registration and login
- JWT-based session authentication
- Bus listing and route-based booking flow
- Seat selection with booking conflict checks
- Booking status management
- Payment UTR duplicate validation
- Admin-style data sync endpoints for buses, users, and bookings
- Health and statistics API endpoints
- MongoDB-backed storage with default bus seeding

## Tech Stack

- Frontend: React, Vite
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Development: Nodemon, Concurrently

## Project Structure

```text
bus/
+-- client/
|   +-- src/
|   +-- index.html
|   +-- package.json
|   +-- vite.config.js
+-- server/
|   +-- data/
|   +-- src/
|   |   +-- models/
|   |   +-- routes/
|   |   +-- index.js
|   |   +-- seed.js
|   +-- .env.example
|   +-- package.json
+-- package.json
+-- README.md
```

## Prerequisites

- Node.js
- npm
- MongoDB running locally or a MongoDB connection string

## Installation

Clone the repository:

```bash
git clone https://github.com/Kalyan-23/BusReservationSystem.git
cd BusReservationSystem
```

Install all dependencies:

```bash
npm run install:all
```

## Environment Variables

Create a `.env` file inside the `server` folder:

```bash
cd server
copy .env.example .env
```

Example configuration:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/godavari_travels
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
ADMIN_PASSWORD=admin123
ADMIN_CODE=GODA@2025
MONGO_CONNECT_TIMEOUT_MS=5000
HEALTH_COUNT_TTL_MS=15000
```

## Run the Project

From the project root, start both frontend and backend:

```bash
npm run dev
```

Run only the frontend:

```bash
npm run client
```

Run only the backend:

```bash
npm run server
```

Default URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`

## API Overview

Main API routes are served under `/api`.

- `GET /api/health` - Check API and database status
- `GET /api/snapshot` - Get buses, users, and bookings snapshot
- `GET /api/stats` - Get booking and revenue stats
- `POST /api/auth/register` - Register a user
- `POST /api/auth/login` - Login a user
- `POST /api/auth/admin-login` - Login an admin user
- `GET /api/auth/me` - Get the current authenticated user
- `POST /api/bookings` - Create or update a booking
- `PATCH /api/bookings/:id/status` - Update booking status
- `GET /api/payments/utr/:utr` - Check whether a payment UTR already exists

## Notes

- The backend seeds default bus data after MongoDB connects.
- Register and login responses return a JWT token used for authenticated API requests.
- Real environment files are ignored by Git.
- `node_modules` and build output folders are ignored and should not be committed.
