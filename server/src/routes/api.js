import { Router } from 'express';
import crypto from 'crypto';
import Bus from '../models/Bus.js';
import User from '../models/User.js';
import Booking from '../models/Booking.js';

const router = Router();

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

function publicUser(data = {}) {
  const { password, passwordHash, ...user } = data;
  return user;
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash = '') {
  const [salt, hash] = storedHash.split(':');
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), candidate);
}

function validateBuses(buses) {
  const seen = new Set();
  for (const bus of buses) {
    if (!bus?.id || !bus.name || !bus.from || !bus.to || !bus.time || !bus.type) {
      throw badRequest('Each bus needs id, name, from, to, time, and type.');
    }
    if (seen.has(bus.id)) throw badRequest(`Duplicate bus id: ${bus.id}`);
    seen.add(bus.id);
    if (Number(bus.price) < 0 || Number(bus.seats) <= 0) {
      throw badRequest(`Invalid price or seats for bus ${bus.id}.`);
    }
  }
}

function validateUsers(users) {
  for (const [email, user] of Object.entries(users)) {
    if (!email || !user?.name || !user?.phone || !user?.email) {
      throw badRequest(`Invalid user record for ${email || 'unknown email'}.`);
    }
    if (email !== user.email) throw badRequest(`User key/email mismatch for ${email}.`);
  }
}

function userDocFromData(email, data) {
  const safeData = publicUser(data);
  return {
    email,
    name: data.name,
    phone: data.phone,
    age: Number(data.age) || undefined,
    gender: data.gender,
    passwordHash: data.passwordHash,
    blocked: Boolean(data.blocked),
    joinedAt: data.joinedAt ? new Date(data.joinedAt) : undefined,
    data: safeData,
  };
}

function validateBookings(bookings) {
  const ids = new Set();
  const utrs = new Set();
  for (const booking of bookings) {
    if (!booking?.id || !booking.userId || !booking.busId || !booking.date || !Array.isArray(booking.seats)) {
      throw badRequest(`Invalid booking record: ${booking?.id || 'missing ticket id'}.`);
    }
    if (ids.has(booking.id)) throw badRequest(`Duplicate booking id: ${booking.id}`);
    ids.add(booking.id);

    const utr = String(booking.utr || '').trim().toLowerCase();
    if (utr && utr !== 'n/a') {
      if (utrs.has(utr)) throw badRequest(`Duplicate payment UTR: ${booking.utr}`);
      utrs.add(utr);
    }
  }
}

function bookingDocFromData(data) {
  return {
    id: data.id,
    userId: data.userId,
    userName: data.userName,
    busId: data.busId,
    busName: data.busName,
    from: data.from,
    to: data.to,
    date: data.date,
    time: data.time,
    type: data.type,
    seats: data.seats || [],
    total: Number(data.total || 0),
    pricePerSeat: Number(data.pricePerSeat || 0),
    utr: data.utr || 'N/A',
    status: data.status || 'PendingApproval',
    bookedAt: data.bookedAt ? new Date(data.bookedAt) : undefined,
    approvedAt: data.approvedAt ? new Date(data.approvedAt) : undefined,
    rejectedAt: data.rejectedAt ? new Date(data.rejectedAt) : undefined,
    cancelledAt: data.cancelledAt ? new Date(data.cancelledAt) : undefined,
    data,
  };
}

async function assertSeatsAvailable(data) {
  const seatNums = new Set((data.seats || []).map((seat) => Number(seat.num)).filter(Boolean));
  if (!seatNums.size) throw badRequest('At least one seat is required.');

  const existingBookings = await Booking.find({
    busId: data.busId,
    date: data.date,
    status: { $in: ['Active', 'PendingApproval'] },
    id: { $ne: data.id },
  }).lean();

  const clash = existingBookings.find((booking) =>
    (booking.seats || booking.data?.seats || []).some((seat) => seatNums.has(Number(seat.num)))
  );

  if (clash) {
    const bookedSeats = (clash.seats || clash.data?.seats || [])
      .map((seat) => Number(seat.num))
      .filter((seat) => seatNums.has(seat));
    throw badRequest(`Seat already booked: ${bookedSeats.join(', ')}.`);
  }
}

async function usersAsObject() {
  const rows = await User.find().lean();
  return rows.reduce((acc, row) => {
    acc[row.email] = row.data;
    return acc;
  }, {});
}

async function bookingsAsArray() {
  const rows = await Booking.find().sort({ createdAt: 1 }).lean();
  return rows.map((row) => row.data);
}

router.get('/snapshot', async (_req, res, next) => {
  try {
    const [buses, users, bookings] = await Promise.all([
      Bus.find().sort({ id: 1 }).lean(),
      usersAsObject(),
      bookingsAsArray(),
    ]);

    res.json({
      buses: buses.map(({ _id, __v, createdAt, updatedAt, ...bus }) => bus),
      users,
      bookings,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/stats', async (_req, res, next) => {
  try {
    const [busCount, userCount, bookings] = await Promise.all([
      Bus.countDocuments(),
      User.countDocuments(),
      bookingsAsArray(),
    ]);
    const activeBookings = bookings.filter((booking) => booking.status === 'Active');
    const pendingPayments = bookings.filter((booking) => booking.status === 'PendingApproval').length;
    const revenue = activeBookings.reduce((sum, booking) => sum + Number(booking.total || 0), 0);

    res.json({
      busCount,
      userCount,
      bookingCount: bookings.length,
      activeBookingCount: activeBookings.length,
      pendingPayments,
      revenue,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/payments/utr/:utr', async (req, res, next) => {
  try {
    const utr = String(req.params.utr || '').trim().toLowerCase();
    if (!utr || utr === 'n/a') return res.json({ exists: false });

    const escapedUtr = utr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const booking = await Booking.findOne({
      $or: [
        { utr: { $regex: `^${escapedUtr}$`, $options: 'i' } },
        { 'data.utr': { $regex: `^${escapedUtr}$`, $options: 'i' } },
      ],
    }).lean();
    res.json({
      exists: Boolean(booking),
      ticketId: booking?.data?.id || null,
      route: booking?.data ? `${booking.data.from} → ${booking.data.to}` : null,
      userName: booking?.data?.userName || null,
    });
  } catch (err) {
    next(err);
  }
});

router.put('/buses/sync', async (req, res, next) => {
  try {
    const buses = Array.isArray(req.body.data) ? req.body.data : [];
    validateBuses(buses);
    await Bus.deleteMany({});
    if (buses.length) await Bus.insertMany(buses);
    res.json({ ok: true, count: buses.length });
  } catch (err) {
    next(err);
  }
});

router.put('/users/sync', async (req, res, next) => {
  try {
    const users = req.body.data && typeof req.body.data === 'object' ? req.body.data : {};
    validateUsers(users);
    const existingUsers = await User.find({}, { email: 1, passwordHash: 1 }).lean();
    const existingHashes = existingUsers.reduce((acc, user) => {
      if (user.passwordHash) acc[user.email] = user.passwordHash;
      return acc;
    }, {});
    await User.deleteMany({});
    const docs = Object.entries(users).map(([email, data]) =>
      userDocFromData(email, {
        ...data,
        passwordHash: data.passwordHash || existingHashes[email] || (data.password ? hashPassword(data.password) : undefined),
      })
    );
    if (docs.length) await User.insertMany(docs);
    res.json({ ok: true, count: docs.length });
  } catch (err) {
    next(err);
  }
});

router.post('/users', async (req, res, next) => {
  try {
    const data = req.body.data && typeof req.body.data === 'object' ? req.body.data : req.body;
    validateUsers({ [data.email]: data });
    const existing = await User.findOne({ email: data.email }).lean();
    if (data.password) data.passwordHash = hashPassword(data.password);
    else if (existing?.passwordHash) data.passwordHash = existing.passwordHash;
    const user = await User.findOneAndUpdate(
      { email: data.email },
      userDocFromData(data.email, data),
      { new: true, upsert: true, runValidators: true }
    ).lean();
    res.status(201).json({ ok: true, user: user.data });
  } catch (err) {
    next(err);
  }
});

router.post('/auth/register', async (req, res, next) => {
  try {
    const data = req.body.data && typeof req.body.data === 'object' ? req.body.data : req.body;
    if (!data.password) throw badRequest('Password is required.');
    validateUsers({ [data.email]: data });

    const existing = await User.findOne({
      $or: [{ email: data.email }, { phone: data.phone }],
    }).lean();
    if (existing) throw badRequest('Account already exists.');

    const userData = {
      ...publicUser(data),
      bookings: [],
      blocked: false,
      joinedAt: new Date().toISOString(),
      passwordHash: hashPassword(data.password),
    };
    const user = await User.create(userDocFromData(data.email, userData));
    res.status(201).json({ ok: true, user: user.data });
  } catch (err) {
    next(err);
  }
});

router.post('/auth/login', async (req, res, next) => {
  try {
    const id = String(req.body.id || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!id || !password) throw badRequest('Email/phone and password are required.');

    const user = await User.findOne({
      $or: [{ email: id }, { phone: id }],
    }).lean();
    if (!user || user.blocked || !verifyPassword(password, user.passwordHash)) {
      throw badRequest(user?.blocked ? 'Your account has been blocked. Contact support.' : 'Invalid credentials.');
    }

    res.json({ ok: true, user: user.data });
  } catch (err) {
    next(err);
  }
});

router.put('/bookings/sync', async (req, res, next) => {
  try {
    const bookings = Array.isArray(req.body.data) ? req.body.data : [];
    validateBookings(bookings);
    await Booking.deleteMany({});
    const docs = bookings.map((data) => bookingDocFromData(data));
    if (docs.length) await Booking.insertMany(docs);
    res.json({ ok: true, count: docs.length });
  } catch (err) {
    next(err);
  }
});

router.post('/bookings', async (req, res, next) => {
  try {
    const data = req.body.data && typeof req.body.data === 'object' ? req.body.data : req.body;
    validateBookings([data]);
    await assertSeatsAvailable(data);
    const booking = await Booking.findOneAndUpdate(
      { id: data.id },
      bookingDocFromData(data),
      { new: true, upsert: true, runValidators: true }
    ).lean();

    const user = await User.findOne({ email: data.userId });
    if (user) {
      const bookings = new Set(user.data?.bookings || []);
      bookings.add(data.id);
      user.data = { ...user.data, bookings: [...bookings] };
      await user.save();
    }

    res.status(201).json({ ok: true, booking: booking.data });
  } catch (err) {
    next(err);
  }
});

router.patch('/bookings/:id/status', async (req, res, next) => {
  try {
    const status = String(req.body.status || '').trim();
    if (!['Active', 'PendingApproval', 'Cancelled'].includes(status)) {
      throw badRequest('Invalid booking status.');
    }

    const booking = await Booking.findOne({ id: req.params.id });
    if (!booking) {
      const err = new Error('Booking not found.');
      err.status = 404;
      throw err;
    }

    const timestampField = status === 'Active' ? 'approvedAt' : status === 'Cancelled' ? 'cancelledAt' : null;
    booking.status = status;
    booking.data = { ...booking.data, status };
    if (timestampField) {
      booking[timestampField] = new Date();
      booking.data[timestampField] = booking[timestampField].toISOString();
    }
    await booking.save();
    res.json({ ok: true, booking: booking.data });
  } catch (err) {
    next(err);
  }
});

router.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

export default router;
