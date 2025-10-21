import { motion } from "framer-motion";
import doctorImage from "../assets/doctor.png";

export default function About() {
  return (
    <div className="relative h-screen bg-gradient-to-b from-blue-50 to-white overflow-hidden flex items-center">
      {/* Decorative floating shapes */}
      <div className="absolute -top-20 -left-10 w-72 h-72 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-16 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 animate-pulse"></div>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-center px-6 md:px-0 gap-10">
        {/* Doctor Image */}
        <motion.div
          className="md:w-1/3 flex justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={doctorImage}
            alt="Doctor"
            className="w-48 h-48 md:w-56 md:h-56 rounded-full shadow-2xl border-4 border-white hover:scale-105 transition-transform duration-500"
          />
        </motion.div>

        {/* Doctor Info */}
        <motion.div
          className="md:w-2/3 text-center md:text-left space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
        >
          <h2 className="text-4xl font-extrabold text-blue-700">
            Dr. Abhijeet Kanade
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            “Dr. Abhijeet Kanade, BDS, is a dedicated dental professional committed to providing gentle, modern, and patient-centered dental care, helping you achieve a healthy and confident smile from the very first visit.”
          </p>
          <div className="inline-block bg-white shadow-lg rounded-lg px-6 py-3 mt-4">
            <p className="text-blue-600 font-semibold">
              Clinic Timings: Mon–Sat, 10 AM – 6 PM
            </p>
          </div>
        </motion.div>
      </div>

      {/* Optional decorative wave at bottom */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#2563EB"
          fillOpacity="0.2"
          d="M0,192L48,176C96,160,192,128,288,128C384,128,480,160,576,181.3C672,203,768,213,864,218.7C960,224,1056,224,1152,197.3C1248,171,1344,117,1392,90.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
