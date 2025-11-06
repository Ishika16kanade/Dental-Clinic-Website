/* eslint-disable no-unused-vars */
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   // Email validation
//   const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!isValidEmail(form.email)) {
//       setMsg("Please enter a valid email address.");
//       return;
//     }

//     try {
//       // Request backend to send OTP
//       const res = await axios.post("http://localhost:5000/api/users/register", form);
//       setMsg(res.data.message);

//       // Save email locally for OTP verification
//       localStorage.setItem("registerEmail", form.email);

//       // Navigate to OTP verification page
//       navigate("/verify-otp");
//     } catch (err) {
//       setMsg(err.response?.data?.message || "Registration failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-blue-50">
//       <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
//         <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Register</h2>
//         <form className="space-y-4" onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none"
//           />
//           <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
//             Register
//           </button>
//         </form>

//         {msg && <p className="text-center text-red-600 mt-4">{msg}</p>}

//         <p className="text-center mt-4 text-gray-600">
//           Already have an account?{" "}
//           <span
//             className="text-blue-600 cursor-pointer hover:underline"
//             onClick={() => navigate("/login")}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// }



// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";
// import registerImage from "../assets/register-3.avif";
// export default function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [msg, setMsg] = useState("");

//   const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!isValidEmail(form.email)) {
//       setMsg("Please enter a valid email address.");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:5000/api/users/register", form);
//       setMsg(res.data.message);
//       localStorage.setItem("registerEmail", form.email);
//       navigate("/verify-otp");
//     } catch (err) {
//       setMsg(err.response?.data?.message || "Registration failed");
//     }
//   };

//   return (
//     <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 font-['Poppins',sans-serif] overflow-hidden px-4 pt-20">
//       {/* 🧭 Added pt-20 for navbar spacing */}

//       {/* Left Side - Image with overlay and animation */}
//       <motion.div
//         initial={{ opacity: 0, x: -60 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         className="relative hidden md:flex md:w-1/2 justify-center items-center p-6"
//       >
//         <motion.img
//           src={registerImage}
//           alt="Register"
//           className="rounded-2xl shadow-2xl w-[85%] max-w-md object-cover brightness-90"
//           animate={{
//             y: [0, -10, 0],
//           }}
//           transition={{
//             repeat: Infinity,
//             duration: 6,
//             ease: "easeInOut",
//           }}
//         />

//         {/* Overlay effect */}
//         <div className="absolute inset-0 bg-gradient-to-tr from-blue-700/60 to-transparent rounded-2xl"></div>

//         {/* Text overlay */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5, duration: 1 }}
//           className="absolute bottom-12 left-12 text-white"
//         >
//           <h2 className="text-4xl font-semibold mb-2">Join Abhijeet's Clinic</h2>
//           <p className="text-lg text-blue-100">
//             Create your account and book appointments with ease.
//           </p>
//         </motion.div>
//       </motion.div>

//       {/* Right Side - Register Form */}
//       <motion.div
//         initial={{ opacity: 0, x: 60 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.8 }}
//         className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-auto"
//       >
//         <h2 className="text-3xl md:text-4xl font-semibold text-blue-700 mb-6 text-center">
//           Create an Account
//         </h2>

//         <form className="w-full space-y-5" onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Email Address"
//             value={form.email}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition"
//           >
//             Register
//           </button>
//         </form>

//         {msg && <p className="text-center text-red-600 mt-4">{msg}</p>}

//         <p className="text-gray-600 text-sm mt-6">
//           Already have an account?{" "}
//           <span
//             className="text-blue-600 cursor-pointer hover:underline"
//             onClick={() => navigate("/login")}
//           >
//             Login here
//           </span>
//         </p>
//       </motion.div>
//     </section>
//   );
// }




/* eslint-disable no-unused-vars */
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import registerImage from "../assets/register-3.avif";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidEmail(form.email)) {
      toast.error("Please enter a valid email address.", { position: "top-center" });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/users/register", form);

      // ✅ Success toast
      toast.success("Registration successful! Redirecting to OTP page...", {
        position: "top-center",
        autoClose: 2000,
      });

      localStorage.setItem("registerEmail", form.email);

      // Redirect after short delay
      setTimeout(() => navigate("/verify-otp"), 2500);
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed", {
        position: "top-center",
      });
    }
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 font-['Poppins',sans-serif] overflow-hidden px-4 pt-20">
      {/* Toast container */}
      <ToastContainer />

      {/* Left Side - Image with animation */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative hidden md:flex md:w-1/2 justify-center items-center p-6"
      >
        <motion.img
          src={registerImage}
          alt="Register"
          className="rounded-2xl shadow-2xl w-[85%] max-w-md object-cover brightness-90"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />

        <div className="absolute inset-0 bg-gradient-to-tr from-blue-700/60 to-transparent rounded-2xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-12 left-12 text-white"
        >
          <h2 className="text-4xl font-semibold mb-2">Join Abhijeet's Clinic</h2>
          <p className="text-lg text-blue-100">
            Create your account and book appointments with ease.
          </p>
        </motion.div>
      </motion.div>

      {/* Right Side - Register Form */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-blue-700 mb-6 text-center">
          Create an Account
        </h2>

        <form className="w-full space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login here
          </span>
        </p>
      </motion.div>
    </section>
  );
}
