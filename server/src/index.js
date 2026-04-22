import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import apiRoutes from './routes/api.js';
import { seedBuses } from './seed.js';
import Bus from './models/Bus.js';
import User from './models/User.js';
import Booking from './models/Booking.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/godavari_travels';
const healthCountTtlMs = Number(process.env.HEALTH_COUNT_TTL_MS || 15000);
let cachedCounts = { buses: 0, users: 0, bookings: 0 };
let lastCountRefresh = 0;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '10mb' }));

async function getCachedCounts() {
  const now = Date.now();
  const dbReady = mongoose.connection.readyState === 1;
  if (!dbReady) return cachedCounts;
  if (now - lastCountRefresh < healthCountTtlMs) return cachedCounts;

  const [buses, users, bookings] = await Promise.all([
    Bus.estimatedDocumentCount(),
    User.estimatedDocumentCount(),
    Booking.estimatedDocumentCount(),
  ]);
  cachedCounts = { buses, users, bookings };
  lastCountRefresh = now;
  return cachedCounts;
}

app.get('/api/health', async (_req, res, next) => {
  try {
    const dbReady = mongoose.connection.readyState === 1;
    const counts = await getCachedCounts();

    res.json({
      ok: dbReady,
      service: 'godavari-travels-api',
      database: {
        name: mongoose.connection.name || null,
        state: mongoose.STATES[mongoose.connection.readyState] || 'unknown',
      },
      counts: {
        buses: counts.buses,
        users: counts.users,
        bookings: counts.bookings,
      },
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

app.use('/api', apiRoutes);

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});

mongoose
  .connect(mongoUri, {
    serverSelectionTimeoutMS: Number(process.env.MONGO_CONNECT_TIMEOUT_MS || 5000),
  })
  .then(() => {
    console.log('MongoDB connected');
    seedBuses()
      .then(() => getCachedCounts())
      .catch((err) => console.error('Bus seed failed:', err.message));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
  });
