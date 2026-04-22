import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    age: Number,
    gender: String,
    passwordHash: String,
    blocked: { type: Boolean, default: false },
    joinedAt: Date,
    data: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
