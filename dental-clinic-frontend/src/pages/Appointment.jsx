



/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import otpImage from "../assets/otp5.avif"; // ✅ check path

export default function Appointment() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: null,
    time: null,
    reason: "",
    description: "",
  });

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [doctorId, setDoctorId] = useState("");

  // ✅ Direct call function — replace the number with your clinic’s
  const handleCall = () => {
    window.location.href = "tel:+916266701009"; // ✅ your real clinic number
  };

  // ✅ Fetch doctor
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctors");
        if (res.data && res.data.length > 0) setDoctorId(res.data[0]._id);
      } catch (err) {
        console.error("Failed to fetch doctor:", err.message);
      }
    };
    fetchDoctor();
  }, []);

  // ✅ Submit appointment form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (!form.name || !form.email || !form.phone)
      return setError("Please fill out all required fields!");
    if (!form.date || !form.time)
      return setError("Please select date and time!");
    if (!doctorId) return setError("Doctor not available.");

    setLoading(true);
    try {
      const datetime = new Date(form.date);
      datetime.setHours(form.time.getHours());
      datetime.setMinutes(form.time.getMinutes());

      const payload = {
        doctorId,
        datetime,
        reason:
          form.reason === "Other"
            ? form.description || "Other"
            : form.reason,
        patientName: form.name,
        patientEmail: form.email,
        patientPhone: form.phone,
      };

      const res = await axios.post(
        "http://localhost:5000/api/appointments",
        payload
      );

      setMsg(res.data.message || "Appointment booked successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        date: null,
        time: null,
        reason: "",
        description: "",
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${otpImage})`, marginTop: "80px" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 mx-4"
      >
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Book Appointment
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          {/* Phone */}
          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          {/* Date */}
          <DatePicker
            selected={form.date}
            onChange={(date) => setForm({ ...form, date })}
            placeholderText="Select Date"
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            minDate={new Date()}
          />

          {/* Time */}
          <DatePicker
            selected={form.time}
            onChange={(time) => setForm({ ...form, time })}
            showTimeSelect
            showTimeSelectOnly
            timeIntervals={15}
            timeCaption="Time"
            dateFormat="h:mm aa"
            placeholderText="Select Time"
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          />

          {/* Reason Dropdown */}
          <select
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            required
          >
            <option value="">Select Reason for Appointment</option>
            <option value="Teeth Whitening">Teeth Whitening</option>
            <option value="Root Canal">Root Canal</option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Braces">Braces</option>
            <option value="Oral Surgery">Oral Surgery</option>
            <option value="Gum Treatment">Gum Treatment</option>
            <option value="Other">Other</option>
          </select>

          {/* Description box for 'Other' */}
          {form.reason === "Other" && (
            <textarea
              placeholder="Please describe your reason"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
            />
          )}

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>

            <button
              type="button"
              onClick={handleCall}
              className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors duration-300"
            >
              Call Clinic
            </button>
          </div>

          {/* Success/Error Messages */}
          {msg && <p className="text-green-600 text-center mt-3">{msg}</p>}
          {error && <p className="text-red-600 text-center mt-3">{error}</p>}
        </form>
      </motion.div>
    </div>
  );
}
