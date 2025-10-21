// backend/controllers/doctorController.js
import Doctor from "../models/Doctor.js";

// Admin: create doctor
export const createDoctor = async (req, res) => {
  const { name, email, specialization, phone, bio, photo } = req.body;
  const exists = await Doctor.findOne({ email });
  if (exists) return res.status(400).json({ message: "Doctor with this email already exists" });

  const doc = await Doctor.create({ name, email, specialization, phone, bio, photo });
  res.status(201).json(doc);
};

// Get all doctors (public)
export const getDoctors = async (req, res) => {
  const docs = await Doctor.find().sort({ name: 1 });
  res.json(docs);
};

// Get single doctor
export const getDoctorById = async (req, res) => {
  const doc = await Doctor.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: "Doctor not found" });
  res.json(doc);
};

// Admin: update doctor
export const updateDoctor = async (req, res) => {
  const doc = await Doctor.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: "Doctor not found" });

  Object.assign(doc, req.body);
  const updated = await doc.save();
  res.json(updated);
};

// Admin: delete
export const deleteDoctor = async (req, res) => {
  const doc = await Doctor.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: "Doctor not found" });
  await doc.remove();
  res.json({ message: "Doctor removed" });
};
