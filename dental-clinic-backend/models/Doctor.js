// backend/models/Doctor.js
import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  specialization: { type: String },
  phone: { type: String },
  bio: { type: String },
  // optional fields for future: availability, slots, photo URL
  photo: { type: String },
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
