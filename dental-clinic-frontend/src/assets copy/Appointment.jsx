/* eslint-disable no-unused-vars */
// import { useState, useEffect } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// export default function Appointment() { // pass logged-in user as prop
//   const [form, setForm] = useState({
//     date: null,
//     time: null,
//     message: "",
//   });
// const user = JSON.parse(localStorage.getItem("user") || "{}");
//   const [msg, setMsg] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [doctorId, setDoctorId] = useState("");

//   // Fetch doctor ID (assuming only one doctor exists)
//   useEffect(() => {
//     const fetchDoctor = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/doctors");
//         if (res.data && res.data.length > 0) setDoctorId(res.data[0]._id);
//       } catch (err) {
//         console.error("Failed to fetch doctor:", err.message);
//       }
//     };
//     fetchDoctor();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMsg(""); setError("");

//     if (!form.date || !form.time) return setError("Please select date and time!");
//     if (!user) return setError("You must be logged in to book an appointment.");
//     if (!doctorId) return setError("Doctor not available.");

//     setLoading(true);
//     try {
//       const datetime = new Date(form.date);
//       datetime.setHours(form.time.getHours());
//       datetime.setMinutes(form.time.getMinutes());

//       const payload = {
//         doctorId,
//         datetime,
//         reason: form.message,
//         patientId: user?._id, // send logged-in patient id
//         patientName: user.name,
//         patientEmail: user.email
//       };

//       // Pass JWT token in headers
//       const res = await axios.post(
//         "http://localhost:5000/api/appointments",
//         payload,
//         { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
//       );

//       setMsg(res.data.message);
//       setForm({ date: null, time: null, message: "" });
//     } catch (err) {
//       console.error(err);
//       setError(err.response?.data?.message || "Booking failed");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-3xl shadow-xl">
//       <h2 className="text-2xl font-bold text-center mb-6">Book Appointment</h2>

//       {!user ? (
//         <p className="text-center text-red-600">Please log in to book an appointment.</p>
//       ) : (
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <DatePicker
//             selected={form.date}
//             onChange={(date) => setForm({ ...form, date })}
//             placeholderText="Select Date"
//             className="w-full border p-2 rounded"
//             minDate={new Date()}
//           />

//           <DatePicker
//             selected={form.time}
//             onChange={(time) => setForm({ ...form, time })}
//             showTimeSelect
//             showTimeSelectOnly
//             timeIntervals={15}
//             timeCaption="Time"
//             dateFormat="h:mm aa"
//             placeholderText="Select Time"
//             className="w-full border p-2 rounded"
//           />

//           <textarea
//             name="message"
//             placeholder="Reason"
//             value={form.message}
//             onChange={(e) => setForm({ ...form, message: e.target.value })}
//             className="w-full border p-2 rounded"
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
//           >
//             {loading ? "Booking..." : "Book Appointment"}
//           </button>

//           {msg && <p className="text-green-600 mt-2">{msg}</p>}
//           {error && <p className="text-red-600 mt-2">{error}</p>}
//         </form>
//       )}
//     </div>
//   );
// }






import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Appointment() {
  const [form, setForm] = useState({
    date: null,
    time: null,
    message: "",
  });

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [loading, setLoading] = useState(false);
  const [doctorId, setDoctorId] = useState("");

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

    if (!form.date || !form.time) {
      toast.error("Please select both date and time!");
      return;
    }
    if (!user) {
      toast.error("You must be logged in to book an appointment.");
      return;
    }
    if (!doctorId) {
      toast.error("Doctor not available.");
      return;
    }

    setLoading(true);
    try {
      const datetime = new Date(form.date);
      datetime.setHours(form.time.getHours());
      datetime.setMinutes(form.time.getMinutes());

      const payload = {
        doctorId,
        datetime,
        reason: form.message,
        patientId: user?._id,
        patientName: user.name,
        patientEmail: user.email,
      };

      const res = await axios.post(
        "http://localhost:5000/api/appointments",
        payload,
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      toast.success("Appointment booked successfully!");
      setForm({ date: null, time: null, message: "" });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-24 pb-16 flex justify-center items-start px-4">
      <ToastContainer position="top-center" autoClose={2000} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg"
      >
        <h2 className="text-3xl font-semibold text-center text-blue-700 mb-6">
          Book an Appointment
        </h2>

        {!user ? (
          <p className="text-center text-red-600 font-medium">
            Please log in to book an appointment.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <DatePicker
                selected={form.date}
                onChange={(date) => setForm({ ...form, date })}
                placeholderText="Select Date"
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none"
                minDate={new Date()}
              />
            </div>

            <div>
              <DatePicker
                selected={form.time}
                onChange={(time) => setForm({ ...form, time })}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                timeCaption="Time"
                dateFormat="h:mm aa"
                placeholderText="Select Time"
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            <textarea
              name="message"
              placeholder="Reason for Appointment"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-400 outline-none resize-none h-24"
            />

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className={`w-full text-white font-semibold py-3 rounded-xl transition-all ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-xl"
              }`}
            >
              {loading ? "Booking..." : "Confirm Appointment"}
            </motion.button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
