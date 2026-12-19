import 'dotenv/config';
import { Router } from 'express';
import { buildBooking, assertTransition, occupiedOnly, normalizeReference } from './bookingPolicy.js';
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import Bus from '../models/Bus.js';
import User from '../models/User.js';
import Booking from '../models/Booking.js';

const router = Router();
const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret || jwtSecret.length < 32 || jwtSecret.startsWith('replace_')) throw new Error('Set JWT_SECRET to a random secret of at least 32 characters.');
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '7d';
const adminPassword = process.env.ADMIN_PASSWORD;
const adminCode = process.env.ADMIN_CODE;

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

function publicUser(data = {}) {
  const { password, passwordHash, ...user } = data;
  return user;
}

function createToken(user) {
  return jwt.sign(
    {
      sub: user.email,
      email: user.email,
      name: user.name,
      isAdmin: Boolean(user.isAdmin),
    },
    jwtSecret,
    { expiresIn: jwtExpiresIn }
  );
}

async function requireAuth(req, _res, next) {
  try {
    const [scheme, token] = String(req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) {
      const err = new Error('Authentication token is required.');
      err.status = 401;
      throw err;
    }

    const payload = jwt.verify(token, jwtSecret, { algorithms: ['HS256'] });
    if (payload.isAdmin) {
      req.auth = {
        ...payload,
        user: { name: payload.name, email: payload.email, isAdmin: true },
      };
      return next();
    }

    const user = await User.findOne({ email: payload.email }).lean();
    if (!user || user.blocked) {
      const err = new Error(user?.blocked ? 'Your account has been blocked. Contact support.' : 'User not found.');
      err.status = 401;
      throw err;
    }

    req.auth = { ...payload, isAdmin: false, user: publicUser(user.data) };
    next();
  } catch (err) {
    if (!err.status) err.status = 401;
    next(err);
  }
}

function requireAdmin(req, _res, next) {
  if (!req.auth?.isAdmin) return next(Object.assign(new Error('Administrator access required.'), {status:403}));
  next();
}
function optionalAuth(req,res,next) {
  return req.headers.authorization ? requireAuth(req,res,next) : next();
}

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash = '') {
  const [salt, hash] = storedHash.split(':');
  if (!salt || !hash || !/^[0-9a-f]{128}$/i.test(hash)) return false;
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
    if (!Number.isFinite(Number(bus.price)) || Number(bus.price) < 0 || !Number.isInteger(Number(bus.seats)) || Number(bus.seats) <= 0) {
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
    utrKey: data.utr && data.utr !== 'N/A' ? normalizeReference(data.utr) : undefined,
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

router.get('/snapshot', optionalAuth, async (req, res, next) => {
  try {
    const [buses, users, bookings] = await Promise.all([
      Bus.find().sort({ id: 1 }).lean(),
      usersAsObject(),
      bookingsAsArray(),
    ]);

    res.json({
      buses: buses.map(({ _id, __v, createdAt, updatedAt, ...bus }) => bus),
      users: req.auth?.isAdmin ? Object.fromEntries(Object.entries(users).map(([key,value])=>[key,publicUser(value)]))
        : req.auth ? {[req.auth.email]:publicUser(req.auth.user)} : {},
      bookings: bookings.flatMap(b => req.auth?.isAdmin || (req.auth && b.userId === req.auth.email)
        ? [b] : ['Active','PendingApproval'].includes(b.status) ? [occupiedOnly(b)] : []),
    });
  } catch (err) {
    next(err);
  }
});

router.get('/stats', requireAuth, requireAdmin, async (_req, res, next) => {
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

router.get('/payments/utr/:utr', requireAuth, async (req, res, next) => {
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

    });
  } catch (err) {
    next(err);
  }
});

router.put('/buses/sync', requireAuth, requireAdmin, async (req, res, next) => {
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

router.put('/users/sync', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const users = req.body.data && typeof req.body.data === 'object' ? req.body.data : {};
    validateUsers(users);
    const existingUsers = await User.find({}, { email: 1, passwordHash: 1 }).lean();
    const existingHashes = existingUsers.reduce((acc, user) => {
      if (user.passwordHash) acc[user.email] = user.passwordHash;
      return acc;
    }, {});
    // Preserve staff-controlled access and existing password hashes during admin updates.
    const docs = Object.entries(users).map(([email, data]) =>
      userDocFromData(email, {
        ...data,
        passwordHash: existingHashes[email],
      })
    );
    if (docs.some(doc=>!doc.passwordHash)) throw badRequest('Register new accounts through the registration endpoint.');
    if (docs.length) await User.bulkWrite(docs.map(doc=>({updateOne:{filter:{email:doc.email},update:{$set:doc},upsert:false}})));
    await User.deleteMany({email:{$nin:docs.map(doc=>doc.email)}});
    res.json({ok:true,count:docs.length});
  } catch (err) {
    next(err);
  }
});

router.patch('/users/me', requireAuth, async (req,res,next)=>{
  try {
    if (req.auth.isAdmin) throw badRequest('Passenger account required.');
    const user=await User.findOne({email:req.auth.email});
    if (!user) throw badRequest('User not found.');
    const data=req.body.data||{};
    const safe={...user.data};
    for (const key of ['name','age','phone','gender','emergency','prefs','photo']) {
      if (data[key] !== undefined) safe[key]=data[key];
    }
    validateUsers({[user.email]:safe});
    if (typeof safe.name !== 'string' || safe.name.length>100 || /[<>]/.test(safe.name) || !/^\d{10}$/.test(safe.phone)) throw badRequest('Invalid profile data.');
    if (safe.photo && !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(safe.photo)) throw badRequest('Select a PNG, JPEG or WebP image.');
    user.name=safe.name; user.phone=safe.phone; user.age=Number(safe.age)||undefined; user.gender=safe.gender; user.data=publicUser(safe);
    await user.save();
    res.json({ok:true,user:user.data});
  }catch(err){next(err);}
});
router.patch('/users/me/password', requireAuth, async(req,res,next)=>{
  try {
    const user=await User.findOne({email:req.auth.email});
    const current=String(req.body.currentPassword||'');
    const password=String(req.body.newPassword||'');
    if (!user||!verifyPassword(current,user.passwordHash))throw badRequest('Current password is incorrect.');
    if(password.length<8||password.length>128||!/[a-z]/i.test(password)||!/\d/.test(password))throw badRequest('Password must be 8–128 characters with letters and digits.');
    user.passwordHash=hashPassword(password);await user.save();res.json({ok:true});
  }catch(err){next(err);}
});

router.post('/auth/register', async (req, res, next) => {
  try {
    const data = req.body.data && typeof req.body.data === 'object' ? req.body.data : req.body;
    if (typeof data.password !== 'string' || data.password.length<8 || data.password.length>128)
      throw badRequest('Password must be 8–128 characters.');
    data.email=String(data.email||'').trim().toLowerCase();
    if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)||!/^\d{10}$/.test(data.phone)||typeof data.name!=='string'||data.name.length>100||/[<>]/.test(data.name))throw badRequest('Invalid account details.');
    validateUsers({ [data.email]: data });

    const existing = await User.findOne({
      $or: [{ email: data.email }, { phone: data.phone }],
    }).lean();
    if (existing) throw badRequest('Account already exists.');

    const userData = {
      name:data.name,email:data.email,phone:data.phone,age:Number(data.age)||undefined,gender:data.gender,
      bookings: [],
      blocked: false,
      joinedAt: new Date().toISOString(),
      passwordHash: hashPassword(data.password),
    };
    const user = await User.create(userDocFromData(data.email, userData));
    res.status(201).json({ ok: true, user: user.data, token: createToken(user.data) });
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

    res.json({ ok: true, user: {...publicUser(user.data),isAdmin:false}, token: createToken({...publicUser(user.data),isAdmin:false}) });
  } catch (err) {
    next(err);
  }
});

router.post('/auth/admin-login', (req, res, next) => {
  try {
    const password = String(req.body.password || '');
    const code = String(req.body.code || '');
    if (!adminPassword || !adminCode || password !== adminPassword || code !== adminCode) throw badRequest('Invalid admin credentials.');

    const admin = { name: 'Administrator', email: 'admin', isAdmin: true };
    res.json({ ok: true, user: admin, token: createToken(admin) });
  } catch (err) {
    next(err);
  }
});

router.get('/auth/me', requireAuth, (req, res) => {
  res.json({ ok: true, user: req.auth.user });
});

router.post('/bookings', requireAuth, async (req, res, next) => {
  try {
    const request = req.body.data && typeof req.body.data === 'object' ? req.body.data : req.body;
    const bus = await Bus.findOne({id:request.busId}).lean();
    const data = buildBooking(request,bus,req.auth);
    await Booking.init(); // Ensure the unique seat/reference indexes exist before writing.
    const reference = await Booking.findOne({utr: { $regex: '^'+data.utr+'$', $options:'i' }}).lean();
    if (reference) throw Object.assign(new Error('Payment reference already submitted.'),{status:409});
    await assertSeatsAvailable(data);
    const booking = await Booking.create(bookingDocFromData(data));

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

router.patch('/bookings/:id/status', requireAuth, async (req, res, next) => {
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
    if (!req.auth.isAdmin && booking.userId !== req.auth.email) throw badRequest('You can only update your own bookings.');

    assertTransition(booking.status,status,req.auth.isAdmin);
    await Booking.init();
    const timestampField = status === 'Active' ? 'approvedAt' : status === 'Cancelled' ? 'cancelledAt' : null;
    const updatedData = { ...booking.data, status };
    const patch = {status,data:updatedData};
    if(timestampField){patch[timestampField]=new Date();updatedData[timestampField]=patch[timestampField].toISOString();}
    const updated = await Booking.findOneAndUpdate({id:booking.id,status:booking.status},{$set:patch},{new:true}).lean();
    if(!updated)throw Object.assign(new Error('Booking changed; refresh and try again.'),{status:409});
    res.json({ok:true,booking:updated.data});
  } catch (err) {
    next(err);
  }
});

router.use((err, _req, res, _next) => {
  if (err.code === 11000) return res.status(409).json({error:'Seat, ticket or payment reference is already reserved.'});
  const status = err.status || 500;
  if (status >= 500) console.error(err.name || 'Server error');
  res.status(status).json({ error: status >= 500 ? 'Request could not be completed.' : err.message });
});

export default router;
