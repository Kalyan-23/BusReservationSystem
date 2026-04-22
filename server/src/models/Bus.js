import mongoose from 'mongoose';

const busSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    time: { type: String, required: true },
    type: { type: String, required: true },
    price: { type: Number, required: true },
    distance: Number,
    duration: Number,
    seats: Number,
  },
  { timestamps: true }
);

export default mongoose.model('Bus', busSchema);
