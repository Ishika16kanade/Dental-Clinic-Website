import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function Appointment({ user }) { // pass logged-in user as prop
  const [form, setForm] = useState({
    date: null,
    time: null,
    message: "",
  });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [doctorId, setDoctorId] = useState("");

  // Fetch doctor ID (assuming only one doctor exists)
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(""); setError("");

    if (!form.date || !form.time) return setError("Please select date and time!");
    if (!user) return setError("You must be logged in to book an appointment.");
    if (!doctorId) return setError("Doctor not available.");

    setLoading(true);
    try {
      const datetime = new Date(form.date);
      datetime.setHours(form.time.getHours());
      datetime.setMinutes(form.time.getMinutes());

      const payload = {
        doctorId,
        datetime,
        reason: form.message,
        patientId: user._id, // send logged-in patient id
      };

      // Pass JWT token in headers
      const res = await axios.post(
        "http://localhost:5000/api/appointments",
        payload,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      setMsg(res.data.message);
      setForm({ date: null, time: null, message: "" });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Booking failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-3xl shadow-xl">
      <h2 className="text-2xl font-bold text-center mb-6">Book Appointment</h2>

      {!user ? (
        <p className="text-center text-red-600">Please log in to book an appointment.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <DatePicker
            selected={form.date}
            onChange={(date) => setForm({ ...form, date })}
            placeholderText="Select Date"
            className="w-full border p-2 rounded"
            minDate={new Date()}
          />

          <DatePicker
            selected={form.time}
            onChange={(time) => setForm({ ...form, time })}
            showTimeSelect
            showTimeSelectOnly
            timeIntervals={15}
            timeCaption="Time"
            dateFormat="h:mm aa"
            placeholderText="Select Time"
            className="w-full border p-2 rounded"
          />

          <textarea
            name="message"
            placeholder="Reason"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full border p-2 rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            {loading ? "Booking..." : "Book Appointment"}
          </button>

          {msg && <p className="text-green-600 mt-2">{msg}</p>}
          {error && <p className="text-red-600 mt-2">{error}</p>}
        </form>
      )}
    </div>
  );
}
