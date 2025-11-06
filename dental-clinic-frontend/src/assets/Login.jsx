/* eslint-disable no-unused-vars */


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import loginImage from "../assets/login-1.jpg"; // ✅ Make sure image path is correct

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      console.log("Logincall");
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      console.log(res);
      localStorage.setItem("user", JSON.stringify(res.data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 font-['Poppins',sans-serif] overflow-hidden px-4 pt-20">
      {/* 🧭 Added pt-20 for navbar spacing */}

      {/* Left Side - Image with overlay and welcome text */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="relative hidden md:flex md:w-1/2 justify-center items-center p-6"
      >
        <img
          src={loginImage}
          alt="Dental Login"
          className="rounded-2xl shadow-2xl w-[85%] max-w-md object-cover brightness-90"
        />

        {/* Overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-700/60 to-transparent rounded-2xl"></div>

        {/* Animated Welcome Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute bottom-12 left-12 text-white"
        >
          <h2 className="text-4xl font-semibold mb-2">Welcome Back!</h2>
          <p className="text-lg text-blue-100">
            We're glad to see you again at <span className="font-medium">our clinic</span>.
          </p>
        </motion.div>
      </motion.div>

      {/* Right Side - Login Form */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 bg-white rounded-2xl shadow-xl max-w-md mx-auto"
      >
        <h2 className="text-3xl md:text-4xl font-semibold text-blue-700 mb-6">
          Login 
        </h2>

        <form onSubmit={handleSubmit} className="w-full space-y-5">
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-lg hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-gray-600 text-sm mt-6">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Register here
          </span>
        </p>
      </motion.div>
    </section>
  );
}
