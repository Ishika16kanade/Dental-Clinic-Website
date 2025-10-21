// backend/controllers/appointmentController.js
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";

export const createAppointment = async (req, res) => {
  try {
    const { doctorId, datetime, reason, patientId, patientName, patientEmail } = req.body;

    // validate
    if (!doctorId || !datetime) return res.status(400).json({ message: "doctorId and datetime required" });

    // ensure doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });

    // Determine patient info:
    let patient;
    if (req.user) {
      patient = req.user;
    } else if (patientId) {
      patient = await User.findById(patientId);
    }

    // If patient not found and frontend provided name/email, create a temporary patient record OR store names
    const createdByName = patient ? patient.name : patientName || "Guest";
    const createdByEmail = patient ? patient.email : patientEmail || "";

    const dt = new Date(datetime);
    if (isNaN(dt.getTime())) return res.status(400).json({ message: "Invalid datetime" });

    // Prevent double-booking: same doctor and same datetime
    const conflict = await Appointment.findOne({ doctor: doctorId, datetime: dt });
    if (conflict) return res.status(400).json({ message: "This slot is already booked. Choose another time." });

    // Create appointment
    const appt = await Appointment.create({
      patient: patient ? patient._id : null,
      doctor: doctor._id,
      datetime: dt,
      reason,
      createdByPatientName: createdByName,
      createdByPatientEmail: createdByEmail,
    });

    // Send emails
    // Email to patient (if email available)
    if (createdByEmail) {
      const patientHtml = `
        <h3>Appointment Received</h3>
        <p>Dear ${createdByName},</p>
        <p>Your appointment request with <strong>${doctor.name}</strong> is received.</p>
        <p><strong>Date & Time:</strong> ${dt.toLocaleString()}</p>
        <p>We will confirm the appointment shortly.</p>
        <br/><p>- Superspeciality Dental Clinic</p>
      `;
      try { await sendEmail({ to: createdByEmail, subject: "Appointment Request Received", html: patientHtml }); } catch (e) { console.error("Email to patient failed", e.message); }
    }

    // Email to doctor/admin
    const adminHtml = `
      <h3>New Appointment Request</h3>
      <p><b>Patient:</b> ${createdByName} (${createdByEmail || "no email"})</p>
      <p><b>Date & Time:</b> ${dt.toLocaleString()}</p>
      <p><b>Reason:</b> ${reason || "N/A"}</p>
    `;
    try { await sendEmail({ to: process.env.EMAIL_USER, subject: "New Appointment Request", html: adminHtml }); } catch (e) { console.error("Email to admin failed", e.message); }

    res.status(201).json({ message: "Appointment created", appointment: appt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error while creating appointment" });
  }
};


export const getAppointments = async (req, res) => {
  const user = req.user;
  if (user.role === "doctor") {
    // doctor sees only their appointments
    const doctor = await Doctor.findOne({ email: user.email });
    if (!doctor) return res.status(404).json({ message: "Doctor profile not found" });
    const appts = await Appointment.find({ doctor: doctor._id }).populate("patient doctor").sort({ datetime: 1 });
    return res.json(appts);
  }
  // admin sees all, patients see own
  if (user.role === "patient") {
    const appts = await Appointment.find({ patient: user._id }).populate("patient doctor").sort({ datetime: 1 });
    return res.json(appts);
  }
  // admin
  const appts = await Appointment.find().populate("patient doctor").sort({ datetime: 1 });
  res.json(appts);
};

// Update appointment status (admin/doctor)
export const updateAppointmentStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const appt = await Appointment.findById(id).populate("patient doctor");
  if (!appt) return res.status(404).json({ message: "Appointment not found" });

  appt.status = status;
  await appt.save();

  // notify patient by email if email exists
  if (appt.createdByPatientEmail) {
    const html = `
      <h3>Appointment ${status}</h3>
      <p>Dear ${appt.createdByPatientName},</p>
      <p>Your appointment on <b>${appt.datetime.toLocaleString()}</b> with <b>${appt.doctor.name}</b> has been updated to <b>${status}</b>.</p>
      <br/><p>- Superspeciality Dental Clinic</p>
    `;
    try { await sendEmail({ to: appt.createdByPatientEmail, subject: `Appointment ${status}`, html }); } catch (e) { console.error("Failed sending status email:", e.message); }
  }

  res.json(appt);
};

// Delete appointment (admin)
export const deleteAppointment = async (req, res) => {
  const { id } = req.params;
  const appt = await Appointment.findById(id);
  if (!appt) return res.status(404).json({ message: "Appointment not found" });
  await appt.remove();
  res.json({ message: "Appointment removed" });
};
