// /* eslint-disable no-unused-vars */





// import { motion } from "framer-motion";
// import doctorImage from "../assets/doctor.png";

// export default function About() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-20">
//       {/* Decorative glowing circles */}
//       <motion.div
//         className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"
//         animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
//         transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
//       />
//       <motion.div
//         className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-300 rounded-full opacity-10 blur-2xl"
//         animate={{ y: [0, -20, 0], x: [0, -15, 0] }}
//         transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
//       />

//       <div className="max-w-7xl mx-auto px-8 lg:px-20 flex flex-col-reverse lg:flex-row items-center gap-14 relative z-10">
//         {/* Left Content */}
//         <motion.div
//           initial={{ opacity: 0, x: -40 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1 }}
//           className="w-full lg:w-1/2 text-center lg:text-left space-y-6"
//         >
//           <h2 className="text-4xl md:text-5xl font-extrabold text-blue-700 leading-tight">
//             Meet
//             <br />
//             <motion.span
//               className="text-blue-800 inline-block"
//               initial={{ width: 0 }}
//               animate={{ width: "100%" }}
//               transition={{ duration: 1.5, ease: "easeInOut" }}
//               style={{
//                 overflow: "hidden",
//                 whiteSpace: "nowrap",
//                 display: "inline-block",
//               }}
//             >
//               {" Dr. Abhijeet Kanade".split("").map((char, i) => (
//                 <motion.span
//                   key={i}
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: i * 0.05 }}
//                 >
//                   {char}
//                 </motion.span>
//               ))}
//             </motion.span>
//           </h2>

//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             Dr. Abhijeet Kanade (BDS) is a compassionate dental specialist
//             dedicated to transforming smiles through precision, care, and trust.
//             His approach combines modern dental technology with gentle,
//             patient-focused treatment for every individual.
//           </p>

//           {/* Info Cards */}
//           <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 mt-6 max-w-md mx-auto lg:mx-0">
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition"
//             >
//               <p className="text-blue-600 font-semibold text-lg">100</p>
//               <p className="text-gray-700 text-sm">Happy Patients</p>
//             </motion.div>
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition"
//             >
//               <p className="text-blue-600 font-semibold text-lg">24/7</p>
//               <p className="text-gray-700 text-sm">Service Available</p>
//             </motion.div>
//           </div>

//           {/* New Clinic Timings Card */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             whileHover={{ scale: 1.05, rotate: 1 }}
//             transition={{ duration: 0.6 }}
//             className="mt-8 bg-gradient-to-r from-blue-100 to-blue-50 border border-blue-200 rounded-2xl shadow-md px-6 py-4 inline-flex items-center justify-center gap-3 text-blue-800 font-medium"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="w-6 h-6 text-blue-600"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <div className="text-left">
//               <p className="font-semibold text-blue-700">Clinic Timings</p>
//               <p className="text-sm text-gray-600">Mon – Sat, 10 AM – 6 PM</p>
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* Right Doctor Image */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1 }}
//           className="relative w-full lg:w-1/2 flex justify-center"
//         >
//           <motion.img
//             src={doctorImage}
//             alt="Doctor"
//             className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl border-8 border-white"
//             animate={{
//               y: [0, -10, 0],
//               rotate: [0, 1.5, -1.5, 0],
//             }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               repeatType: "mirror",
//             }}
//           />

//           {/* Soft glow around doctor */}
//           <motion.div
//             className="absolute -z-10 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-50"
//             animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
//             transition={{ duration: 4, repeat: Infinity, repeatType: "mirror" }}
//           />
//         </motion.div>
//       </div>

//       {/* Decorative Wave Bottom */}
//       <svg
//         className="absolute bottom-0 w-full"
//         viewBox="0 0 1440 320"
//         xmlns="http://www.w3.org/2000/svg"
//       >
//         <path
//           fill="#2563EB"
//           fillOpacity="0.1"
//           d="M0,288L48,266.7C96,245,192,203,288,197.3C384,192,480,224,576,229.3C672,235,768,213,864,197.3C960,181,1056,171,1152,186.7C1248,203,1344,245,1392,266.7L1440,288L1440,320L0,320Z"
//         ></path>
//       </svg>
//     </section>
//   );
// }



/* eslint-disable no-unused-vars */


import { motion } from "framer-motion";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import doctorImage from "../assets/doctor.png";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-20 font-['Roboto',sans-serif]">
      {/* Decorative glowing circle (left only) */}
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"
        animate={{ y: [0, 20, 0], x: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col-reverse lg:flex-row items-center gap-14 relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="w-full lg:w-1/2 text-center lg:text-left space-y-6"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-700 leading-snug">
            Meet
            <br />
            <motion.span
              className="text-blue-800 inline-block font-extrabold"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{
                overflow: "hidden",
                whiteSpace: "nowrap",
                display: "inline-block",
              }}
            >
              {" Dr. Abhijeet Kanade".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.span>
          </h2>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Dr. Abhijeet Kanade (BDS) is a compassionate dental specialist
            dedicated to transforming smiles through precision, care, and trust.
            His approach combines modern dental technology with gentle,
            patient-focused treatment for every individual.
          </p>

          {/* Info Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 mt-6 max-w-md mx-auto lg:mx-0">
            {/* Happy Patients */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-lg transition"
            >
              <p className="text-blue-600 font-semibold text-xl">100</p>
              <p className="text-gray-700 text-sm md:text-base">Happy Patients</p>
            </motion.div>

            {/* Service Available */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
            >
              <div className="flex items-center gap-2 text-blue-700">
                <MedicalServicesIcon sx={{ fontSize: 22, color: "#2563EB" }} />
                <p className="text-blue-600 font-semibold text-lg">24/7 Service</p>
              </div>
              <p className="text-gray-700 text-sm md:text-base text-center">
                Mon – Sat, 10 AM – 6 PM
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Doctor Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full lg:w-1/2 flex justify-center"
        >
          <motion.img
            src={doctorImage}
            alt="Doctor"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl border-8 border-white"
            animate={{
              y: [0, -10, 0],
              rotate: [0, 1.5, -1.5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          />
        </motion.div>
      </div>

      {/* Decorative Wave Bottom */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#2563EB"
          fillOpacity="0.1"
          d="M0,288L48,266.7C96,245,192,203,288,197.3C384,192,480,224,576,229.3C672,235,768,213,864,197.3C960,181,1056,171,1152,186.7C1248,203,1344,245,1392,266.7L1440,288L1440,320L0,320Z"
        ></path>
      </svg>
    </section>
  );
}
