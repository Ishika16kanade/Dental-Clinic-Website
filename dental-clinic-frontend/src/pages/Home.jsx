import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ClinicImage from "../assets/doctor.png";

export default function Home() {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    const user = localStorage.getItem("user");
    if (user) {
      // If logged in, scroll to appointment section
      const element = document.getElementById("appointment");
      if (element) element.scrollIntoView({ behavior: "smooth" });
    } else {
      // If not logged in, redirect to login page with redirect info
      navigate("/login?redirect=appointment");
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden">
      {/* Abstract floating circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-500 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-600 rounded-full opacity-10 animate-pulse"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-0 py-20">
        {/* Left Text */}
        <div className="md:w-1/2 text-center md:text-left space-y-6 z-10">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold text-blue-700 leading-snug"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Smile Brighter with Our Superspeciality Dental Care
          </motion.h1>
          <motion.p
            className="text-gray-700 text-lg md:text-xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            Gentle, modern, and patient-centered treatments to keep your smile healthy and confident.
          </motion.p>
          <motion.button
            onClick={handleBookAppointment}
            className="bg-blue-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Appointment
          </motion.button>
        </div>

        {/* Right Image */}
        <motion.div
          className="md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end z-10"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="relative">
            <img
              src={ClinicImage}
              alt="Clinic"
              className="w-80 md:w-96 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </div>

      <svg
        className="absolute bottom-0 w-full "
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#2563EB"
          fillOpacity="0.4"
          d="M0,160L48,165.3C96,171,192,181,288,197.3C384,213,480,235,576,218.7C672,203,768,149,864,144C960,139,1056,181,1152,186.7C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
