/* eslint-disable no-unused-vars */



import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import dentalBg from "../assets/dental-illustration.jpg"; // ✅ Check image path

export default function Home() {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/book-appointment");
    } 
    else {
      navigate("/book-appointment");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col justify-center items-center">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${dentalBg})`,
          filter: "brightness(0.85)",
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Transparent Overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px]" />

      {/* Floating Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-300 rounded-full opacity-50"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ y: [0, -25, 0], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 4 + Math.random() * 2, repeat: Infinity }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-3xl px-6 space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-blue-800 drop-shadow-sm"
        >
          Brighten Your Smile with Expert Dental Care 🦷
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-700 md:text-lg leading-relaxed"
        >
          From routine checkups to advanced smile makeovers, our clinic provides
          compassionate care and modern technology for your healthiest smile.
        </motion.p>

        {/* Book Appointment Button */}
        <motion.button
          onClick={handleBookAppointment}
          whileHover={{ scale: 1.1, boxShadow: "0 0 15px rgba(37, 99, 235, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="bg-blue-600 text-white px-10 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300"
        >
          Book Appointment
        </motion.button>
 &nbsp; 
        {/* Clinic Timing Badge with glow */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          whileHover={{ scale: 1.05 }}
          className="mt-10 inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm border border-blue-200 rounded-full px-6 py-3 shadow-md text-blue-800 font-medium relative overflow-hidden"
        >
          {/* Glow animation */}
          <motion.div
            className="absolute inset-0 rounded-full bg-blue-400/20 blur-md"
            animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-blue-600 relative z-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="relative z-10">
            Clinic Timings: Mon – Sat, 10 AM – 6 PM
          </span>
        </motion.div>
      </div>

      {/* Decorative Wave */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#2563EB"
          fillOpacity="0.15"
          d="M0,192L48,170.7C96,149,192,107,288,112C384,117,480,171,576,197.3C672,224,768,224,864,197.3C960,171,1056,117,1152,90.7C1248,64,1344,64,1392,64L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
