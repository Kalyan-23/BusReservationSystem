import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    userName: { type: String, required: true },
    busId: { type: String, required: true, index: true },
    busName: String,
    from: { type: String, required: true },
    to: { type: String, required: true },
    date: { type: String, required: true },
    time: String,
    type: String,
    seats: { type: [mongoose.Schema.Types.Mixed], default: [] },
    total: { type: Number, required: true },
    pricePerSeat: Number,
    utr: { type: String, default: 'N/A', index: true },
    status: { type: String, required: true, default: 'PendingApproval', index: true },
    bookedAt: Date,
    approvedAt: Date,
    rejectedAt: Date,
    cancelledAt: Date,
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
