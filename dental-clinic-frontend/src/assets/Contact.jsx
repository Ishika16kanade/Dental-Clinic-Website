/* eslint-disable no-unused-vars */
// import { useState } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";

// export default function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/contact", form);
//       setMsg(res.data.message);
//       setForm({ name: "", email: "", message: "" }); // Reset form
//     } catch (err) {
//       setMsg("Failed to send message. Try again.");
//     }
//   };

//   return (
//     <div className="snap-start h-screen relative flex flex-col justify-center items-center bg-gradient-to-b from-blue-50 to-white overflow-hidden">
//       {/* Decorative shapes */}
//       <div className="absolute -top-20 -left-16 w-72 h-72 bg-blue-200 rounded-full opacity-20 animate-pulse z-0"></div>
//       <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 animate-pulse z-0"></div>

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl z-10"
//       >
//         <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">
//           Contact Us
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {["name", "email"].map((f) => (
//             <input
//               key={f}
//               name={f}
//               type={f === "email" ? "email" : "text"}
//               placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
//               value={form[f]}
//               onChange={handleChange}
//               required
//               className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none transition"
//             />
//           ))}

//           <textarea
//             name="message"
//             placeholder="Message"
//             value={form.message}
//             onChange={handleChange}
//             required
//             className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-300 outline-none transition"
//           />

//           <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
//             Send
//           </button>
//         </form>

//         {msg && <p className="text-green-600 mt-4 text-center font-medium">{msg}</p>}

//         {/* Google Map */}
//         <div className="mt-6 rounded overflow-hidden shadow-lg">
//           <iframe
//             title="Clinic Location"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3703.9294732109465!2d76.34764799999999!3d21.821655699999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd81b5068566319%3A0x10d1a11d24734e46!2sDR%20ABHIJEET%E2%80%99S%20SUPERSPECIALITY%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1760769450159!5m2!1sen!2sin"
//             width="100%"
//             height="250"
//             style={{ border: 0 }}
//             allowFullScreen
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//           ></iframe>
//         </div>
//       </motion.div>
//     </div>
//   );
// }
// import { useState } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";

// export default function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const [msg, setMsg] = useState("");

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/api/contact", form);
//       setMsg(res.data.message);
//       setForm({ name: "", email: "", message: "" });
//     } catch (err) {
//       setMsg("Failed to send message. Try again.");
//     }
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-16 relative overflow-hidden">
//       {/* Decorative shapes */}
//       <div className="absolute -top-32 -left-20 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
//       <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 blur-3xl"></div>

//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7 }}
//         className="relative z-10 w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden"
//       >
//         <div className="grid md:grid-cols-2">
//           {/* Left: Contact Form */}
//           <div className="p-8 sm:p-10 flex flex-col justify-center">
//             <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center md:text-left">
//               Contact Us
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               {["name", "email"].map((f) => (
//                 <input
//                   key={f}
//                   name={f}
//                   type={f === "email" ? "email" : "text"}
//                   placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
//                   value={form[f]}
//                   onChange={handleChange}
//                   required
//                   className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
//                 />
//               ))}

//               <textarea
//                 name="message"
//                 placeholder="Message"
//                 value={form.message}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition min-h-[120px]"
//               ></textarea>

//               <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors">
//                 Send Message
//               </button>
//             </form>

//             {msg && (
//               <p
//                 className={`mt-4 text-center font-medium ${
//                   msg.includes("Failed") ? "text-red-600" : "text-green-600"
//                 }`}
//               >
//                 {msg}
//               </p>
//             )}
//           </div>

//           {/* Right: Google Map */}
//           <div className="w-full h-[300px] md:h-auto">
//             <iframe
//               title="Clinic Location"
//               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3703.9294732109465!2d76.34764799999999!3d21.821655699999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd81b5068566319%3A0x10d1a11d24734e46!2sDR%20ABHIJEET%E2%80%99S%20SUPERSPECIALITY%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1760769450159!5m2!1sen!2sin"
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               className="rounded-b-3xl md:rounded-r-3xl md:rounded-bl-none shadow-inner"
//             ></iframe>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }


import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaInstagram, FaEnvelope, FaPhoneAlt } from "react-icons/fa"; // ✅ Import icons
import contactBg from "../assets/teeth.png"; // Decorative image

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/contact", form);
      setMsg(res.data.message);
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setMsg("Failed to send message. Try again.");
    }
  };

  return (
    <section
      className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center py-16 px-4 sm:px-6 lg:px-16 relative overflow-hidden mt-24"
    >
      {/* Subtle background image */}
      <div
        className="absolute inset-0 bg-no-repeat bg-contain bg-right-bottom opacity-10"
        style={{ backgroundImage: `url(${contactBg})` }}
      ></div>

      {/* Decorative blurred shapes */}
      <div className="absolute -top-32 -left-20 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-6xl bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="grid md:grid-cols-2">
          {/* Left: Contact Form */}
          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center md:text-left">
              Contact Us
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {["name", "email"].map((f) => (
                <input
                  key={f}
                  name={f}
                  type={f === "email" ? "email" : "text"}
                  placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
                  value={form[f]}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition"
                />
              ))}

              <textarea
                name="message"
                placeholder="Message"
                value={form.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none transition min-h-[120px]"
              ></textarea>

              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-xl">
                Sending  Message
              </button>
            </form>

            {msg && (
              <p
                className={`mt-4 text-center font-medium ${
                  msg.includes("Failed") ? "text-red-600" : "text-green-600"
                }`}
              >
                {msg}
              </p>
            )}

            {/* ✅ Social Media Icons */}
            <div className="flex justify-center gap-6 mt-8 text-blue-700 text-2xl">
              <a
                href="mailto:dentalclinic@gmail.com"
                className="hover:text-blue-500 transition-transform hover:scale-110"
                title="Email Us"
              >
                <FaEnvelope />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition-transform hover:scale-110"
                title="Follow on Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="tel:+919876543210"
                className="hover:text-green-500 transition-transform hover:scale-110"
                title="Call Us"
              >
                <FaPhoneAlt />
              </a>
            </div>
          </div>

          {/* Right: Google Map */}
          <div className="w-full h-[300px] md:h-auto">
            <iframe
              title="Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3703.9294732109465!2d76.34764799999999!3d21.821655699999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd81b5068566319%3A0x10d1a11d24734e46!2sDR%20ABHIJEET%E2%80%99S%20SUPERSPECIALITY%20DENTAL%20CLINIC!5e0!3m2!1sen!2sin!4v1760769450159!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-b-3xl md:rounded-r-3xl md:rounded-bl-none shadow-inner"
            ></iframe>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

