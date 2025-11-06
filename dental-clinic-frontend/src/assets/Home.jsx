/* eslint-disable no-unused-vars */
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import ClinicImage from "../assets/doctor.png";

// export default function Home() {
//   const navigate = useNavigate();

//   const handleBookAppointment = () => {
//     const user = localStorage.getItem("user");
//     if (user) {
//       navigate("/book-appointment");
//       // If logged in, scroll to appointment section
//       const element = document.getElementById("appointment");
//       if (element) element.scrollIntoView({ behavior: "smooth" });
//     } else {
//       // If not logged in, redirect to login page with redirect info
//       navigate("/login?redirect=appointment");
//     }
//   };

//   return (
//     <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden">
//       {/* Abstract floating circles */}
//       <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-500 rounded-full opacity-20 animate-pulse"></div>
//       <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-600 rounded-full opacity-10 animate-pulse"></div>

//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-0 py-20">
//         {/* Left Text */}
//         <div className="md:w-1/2 text-center md:text-left space-y-6 z-10">
//           <motion.h1
//             className="text-5xl md:text-6xl font-extrabold text-blue-700 leading-snug"
//             initial={{ opacity: 0, y: -40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//           >
//             Smile Brighter with Our Superspeciality Dental Care
//           </motion.h1>
//           <motion.p
//             className="text-gray-700 text-lg md:text-xl"
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1.2 }}
//           >
//             Gentle, modern, and patient-centered treatments to keep your smile healthy and confident.
//           </motion.p>
//           <motion.button
//             onClick={handleBookAppointment}
//             className="bg-blue-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Book Appointment
//           </motion.button>
//         </div>

//         {/* Right Image */}
//         <motion.div
//           className="md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end z-10"
//           initial={{ opacity: 0, x: 50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//         >
//           <div className="relative">
//             <img
//               src={ClinicImage}
//               alt="Clinic"
//               className="w-80 md:w-96 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
//             />
//           </div>
//         </motion.div>
//       </div>

//       <svg
//         className="absolute bottom-0 w-full "
//         viewBox="0 0 1440 320"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#2563EB"
//           fillOpacity="0.4"
//           d="M0,160L48,165.3C96,171,192,181,288,197.3C384,213,480,235,576,218.7C672,203,768,149,864,144C960,139,1056,181,1152,186.7C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
//         ></path>
//       </svg>
//     </div>
//   );
// }

// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();

//   const handleBookAppointment = () => {
//     const user = localStorage.getItem("user");
//     if (user) {
//       navigate("/book-appointment");
//     } else {
//       navigate("/login?redirect=appointment");
//     }
//   };

//   return (
//     <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-100 flex flex-col justify-center items-center overflow-hidden px-6 md:px-12">

//       {/* Floating Dental Icons */}
//       <div className="absolute top-10 left-10 w-16 h-16 bg-white rounded-full opacity-30 animate-bounce-slow shadow-lg"></div>
//       <div className="absolute bottom-20 right-16 w-20 h-20 bg-white rounded-full opacity-20 animate-bounce-slow shadow-md"></div>
//       <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-white rounded-full opacity-25 animate-bounce-slow shadow-md"></div>

//       {/* Hero Content */}
//       <div className="relative z-10 text-center max-w-3xl space-y-6">
//         <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800">
//           Your Smile, Our Passion
//         </h1>
//         <p className="text-gray-700 md:text-lg">
//           Modern, gentle, and patient-centered dental care to keep your smile healthy and confident.
//         </p>
//         <button
//           onClick={handleBookAppointment}
//           className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300"
//         >
//           Book Appointment
//         </button>
//       </div>

//       {/* Bottom Decorative Wave */}
//       <svg
//         className="absolute bottom-0 w-full"
//         viewBox="0 0 1440 320"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#2563EB"
//           fillOpacity="0.2"
//           d="M0,64L48,69.3C96,75,192,85,288,112C384,139,480,181,576,186.7C672,192,768,160,864,138.7C960,117,1056,107,1152,112C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
//         ></path>
//       </svg>

//       {/* Tailwind Animation (add this in your CSS if not included) */}
//       <style>
//         {`
//           @keyframes bounce-slow {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-20px); }
//           }
//           .animate-bounce-slow {
//             animation: bounce-slow 6s ease-in-out infinite;
//           }
//         `}
//       </style>
//     </div>
//   );
// }



// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useEffect } from "react";
// import dentalBg from "../assets/dental-illustration.jpg"; // ✅ Ensure path is correct

// const slides = [
//   {
//     title: "Your Smile, Our Passion",
//     desc: "Experience advanced dental care with a gentle touch — from routine checkups to cosmetic excellence.",
//     button: "Book Appointment",
//   },
//   {
//     title: "Advanced Dental Treatments",
//     desc: "Using the latest dental technology to ensure precise, painless, and beautiful results for every patient.",
//     button: "Explore Treatments",
//   },
//   {
//     title: "Family-Focused Dental Care",
//     desc: "Friendly, safe, and fun environment for kids and adults — keeping every smile bright and confident.",
//     button: "Meet Our Team",
//   },
// ];

// export default function Home() {
//   const navigate = useNavigate();
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, 6000);
//     return () => clearInterval(timer);
//   }, []);

//   const handleAction = (btn) => {
//     if (btn === "Book Appointment") {
//       const user = localStorage.getItem("user");
//       user ? navigate("/book-appointment") : navigate("/login?redirect=appointment");
//     } else if (btn === "Explore Treatments") {
//       navigate("/services");
//     } else {
//       navigate("/team");
//     }
//   };

//   return (
//     <div
//       className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-6 md:px-12 text-center"
//       style={{
//         backgroundImage: `url(${dentalBg})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       {/* ✨ Light Overlay */}
//       <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]"></div>

//       {/* Floating Dental Icons */}
//       <motion.img
//         src="/assets/tooth.png"
//         alt="Tooth Icon"
//         className="absolute top-16 left-10 w-14 opacity-70"
//         animate={{ y: [0, -10, 0] }}
//         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//       />
//       <motion.img
//         src="/assets/brush.png"
//         alt="Brush Icon"
//         className="absolute bottom-24 right-16 w-16 opacity-60"
//         animate={{ rotate: [0, 10, -10, 0] }}
//         transition={{ duration: 6, repeat: Infinity }}
//       />
//       <motion.img
//         src="/assets/smile.png"
//         alt="Smile Icon"
//         className="absolute top-1/3 right-1/4 w-12 opacity-50"
//         animate={{ scale: [1, 1.1, 1] }}
//         transition={{ duration: 5, repeat: Infinity }}
//       />

//       {/* Hero Text Slider */}
//       <div className="relative z-10 max-w-3xl">
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={index}
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -40 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-4xl md:text-6xl font-extrabold text-blue-800 drop-shadow-sm">
//               <span className="bg-gradient-to-r from-blue-700 to-cyan-400 bg-clip-text text-transparent">
//                 {slides[index].title}
//               </span>
//             </h1>
//             <p className="mt-4 text-gray-800 text-lg md:text-xl font-light leading-relaxed">
//               {slides[index].desc}
//             </p>

//             <motion.button
//               onClick={() => handleAction(slides[index].button)}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.97 }}
//               className="mt-8 px-10 py-3 rounded-full bg-blue-600 text-white font-semibold shadow-lg hover:shadow-blue-400/50 hover:bg-blue-700 transition-all duration-300"
//             >
//               {slides[index].button}
//             </motion.button>
//           </motion.div>
//         </AnimatePresence>

//         {/* Indicators */}
//         <div className="flex justify-center gap-2 mt-8">
//           {slides.map((_, i) => (
//             <button
//               key={i}
//               onClick={() => setIndex(i)}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 i === index ? "bg-blue-600 w-6" : "bg-gray-300"
//               }`}
//             ></button>
//           ))}
//         </div>
//       </div>

//       {/* Decorative Wave */}
//       <svg
//         className="absolute bottom-0 w-full"
//         viewBox="0 0 1440 320"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#2563EB"
//           fillOpacity="0.15"
//           d="M0,64L48,69.3C96,75,192,85,288,112C384,139,480,181,576,186.7C672,192,768,160,864,138.7C960,117,1056,107,1152,112C1248,117,1344,139,1392,149.3L1440,160L1440,320L0,320Z"
//         ></path>
//       </svg>
//     </div>
//   );
// }

// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();

//   const handleBookAppointment = () => {
//     const user = localStorage.getItem("user");
//     if (user) {
//       navigate("/book-appointment");
//     } else {
//       navigate("/login?redirect=appointment");
//     }
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden flex flex-col justify-center items-center bg-gradient-to-b from-blue-50 via-white to-blue-100">
//       {/* Background Illustration */}
//       <div
//         className="absolute inset-0 bg-cover bg-center opacity-20"
//         style={{ backgroundImage: "url('/assets/dental-illustration.jpg')" }}
//       ></div>

//       {/* Floating Dental Icons */}
//       <motion.img
//         src="/assets/tooth.png"
//         alt="Tooth Icon"
//         className="absolute top-24 left-16 w-14 opacity-70"
//         animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
//         transition={{ duration: 6, repeat: Infinity }}
//       />
//       <motion.img
//         src="/assets/brush.png"
//         alt="Brush Icon"
//         className="absolute bottom-28 right-20 w-16 opacity-60"
//         animate={{ y: [0, 15, 0], rotate: [0, -15, 15, 0] }}
//         transition={{ duration: 7, repeat: Infinity }}
//       />
//       <motion.img
//         src="/assets/smile.png"
//         alt="Smile Icon"
//         className="absolute top-1/3 right-1/3 w-12 opacity-50"
//         animate={{ y: [0, -20, 0] }}
//         transition={{ duration: 5, repeat: Infinity }}
//       />

//       {/* Sparkle Animation */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(10)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-2 h-2 bg-white rounded-full opacity-50"
//             style={{
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//             }}
//             animate={{ y: [0, -20, 0], opacity: [0.2, 1, 0.2] }}
//             transition={{ duration: 4 + Math.random() * 2, repeat: Infinity }}
//           />
//         ))}
//       </div>

//       {/* Hero Content */}
//       <div className="relative z-10 text-center max-w-3xl px-6 space-y-6">
//         <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 drop-shadow-sm">
//           Transform Your Smile with Confidence ✨
//         </h1>
//         <p className="text-gray-700 md:text-lg leading-relaxed">
//           Experience gentle, advanced dental care tailored to your comfort.  
//           Our expert dentists are here to make every visit stress-free and full of smiles.
//         </p>
//         <button
//           onClick={handleBookAppointment}
//           className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300"
//         >
//           Book Appointment
//         </button>

//         {/* Trust Badges */}
//         <div className="flex flex-wrap justify-center gap-6 mt-8">
//           <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-blue-700 font-semibold text-sm">
//             🦷 Certified Dentists
//           </div>
//           <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-blue-700 font-semibold text-sm">
//             ⚙️ Advanced Equipment
//           </div>
//           <div className="bg-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-blue-700 font-semibold text-sm">
//             💙 Painless Treatment
//           </div>
//         </div>
//       </div>

//       {/* Decorative Wave */}
//       <svg
//         className="absolute bottom-0 w-full"
//         viewBox="0 0 1440 320"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#2563EB"
//           fillOpacity="0.15"
//           d="M0,192L48,170.7C96,149,192,107,288,112C384,117,480,171,576,197.3C672,224,768,224,864,197.3C960,171,1056,117,1152,90.7C1248,64,1344,64,1392,64L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
//         ></path>
//       </svg>
//     </div>
//   );
// }




// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
//  import dentalBg from "../assets/bg-01.avif"; // ✅ Ensure path is correct

// export default function Home() {
//   const navigate = useNavigate();

//   const handleBookAppointment = () => {
//     const user = localStorage.getItem("user");
//     if (user) {
//       navigate("/book-appointment");
//     } else {
//       navigate("/login?redirect=appointment");
//     }
//   };

//   return (
//     <div className="relative min-h-screen overflow-hidden flex flex-col justify-center items-center">
//       {/* Background with Parallax Effect */}
//       <motion.div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: "url('/assets/bg-01.avif')",
//           filter: "brightness(0.9)",
//         }}
//         animate={{ scale: [1, 1.05, 1] }}
//         transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
//       />

//       {/* Subtle transparent overlay for readability */}
//       <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]" />

//       {/* Floating Dental Icons */}
//       <motion.img
//         src="/assets/tooth.png"
//         alt="Tooth Icon"
//         className="absolute top-24 left-16 w-14 opacity-70"
//         animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
//         transition={{ duration: 6, repeat: Infinity }}
//       />
//       <motion.img
//         src="/assets/brush.png"
//         alt="Brush Icon"
//         className="absolute bottom-28 right-20 w-16 opacity-60"
//         animate={{ y: [0, 15, 0], rotate: [0, -15, 15, 0] }}
//         transition={{ duration: 7, repeat: Infinity }}
//       />
//       <motion.img
//         src="/assets/smile.png"
//         alt="Smile Icon"
//         className="absolute top-1/3 right-1/3 w-12 opacity-50"
//         animate={{ y: [0, -20, 0] }}
//         transition={{ duration: 5, repeat: Infinity }}
//       />

//       {/* Sparkle Particles */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(10)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-2 h-2 bg-white rounded-full opacity-50"
//             style={{
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//             }}
//             animate={{ y: [0, -30, 0], opacity: [0.2, 1, 0.2] }}
//             transition={{ duration: 4 + Math.random() * 2, repeat: Infinity }}
//           />
//         ))}
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 text-center max-w-3xl px-6 space-y-6">
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="text-4xl md:text-5xl font-extrabold text-blue-800 drop-shadow-sm"
//         >
//           Transform Your Smile with Confidence ✨
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 1 }}
//           className="text-gray-700 md:text-lg leading-relaxed"
//         >
//           Experience gentle, advanced dental care tailored to your comfort.  
//           Our expert dentists make every visit stress-free and full of smiles.
//         </motion.p>

//         <motion.button
//           onClick={handleBookAppointment}
//           whileHover={{ scale: 1.07 }}
//           whileTap={{ scale: 0.95 }}
//           className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition-all duration-300"
//         >
//           Book Appointment
//         </motion.button>

//         {/* Trust Badges */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5, duration: 1 }}
//           className="flex flex-wrap justify-center gap-6 mt-8"
//         >
//           <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-blue-700 font-semibold text-sm">
//             🦷 Certified Dentists
//           </div>
//           <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-blue-700 font-semibold text-sm">
//             ⚙️ Advanced Equipment
//           </div>
//           <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md flex items-center gap-2 text-blue-700 font-semibold text-sm">
//             💙 Painless Treatment
//           </div>
//         </motion.div>
//       </div>

//       {/* Decorative Wave at Bottom */}
//       <svg
//         className="absolute bottom-0 w-full"
//         viewBox="0 0 1440 320"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#2563EB"
//           fillOpacity="0.15"
//           d="M0,192L48,170.7C96,149,192,107,288,112C384,117,480,171,576,197.3C672,224,768,224,864,197.3C960,171,1056,117,1152,90.7C1248,64,1344,64,1392,64L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
//         ></path>
//       </svg>
//     </div>
//   );
// }



import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import dentalBg from "../assets/dental-illustration.jpg"; // ✅ Check image path

export default function Home() {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/book-appointment");
    } else {
      navigate("/login?redirect=appointment");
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
