// backend/models/Appointment.js
import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  datetime: { type: Date, required: true }, // exact appointment start datetime
  reason: { type: String,required: true  },
  status: { type: String, enum: ["Pending","Confirmed","Cancelled","Completed"], default: "Pending" },
  createdByPatientName: { type: String, required: true }, // optional denormalized for quick display
  createdByPatientEmail: { type: String, required: true },
  createdByPatientPhone: { type: String, required: true},
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);
