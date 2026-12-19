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
    utrKey: String,
    status: { type: String, required: true, default: 'PendingApproval', index: true },
    bookedAt: Date,
    approvedAt: Date,
    rejectedAt: Date,
    cancelledAt: Date,
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

// A compound unique multikey index prevents concurrent overlapping seats.
bookingSchema.index({busId:1,date:1,'seats.num':1},{
  unique:true, name:'exclusive_reserved_seat',
  partialFilterExpression:{status:{$in:['Active','PendingApproval']}}
});
bookingSchema.index({utrKey:1},{
  unique:true,name:'unique_payment_reference',
  partialFilterExpression:{utrKey:{$type:'string'}}
});

export default mongoose.model('Booking', bookingSchema);
