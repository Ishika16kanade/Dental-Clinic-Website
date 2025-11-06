// export default function Services() {
//   const services = ["Teeth Whitening", "Root Canal", "Dental Implants", "Braces", "Oral Surgery"];
//   return (
//     <div className="p-10 max-w-5xl mx-auto">
//       <h2 className="text-3xl font-bold mb-6 text-center">   Our Services mmmm</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {services.map((s, i) => (
//           <div key={i} className="bg-white shadow-md p-6 rounded hover:scale-105 transition transform">
//             <h3 className="text-xl font-semibold mb-2">{s}</h3>
//             <p>High-quality {s.toLowerCase()} for your dental health and perfect smile.</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }




import { FaTeeth, FaTooth, FaTeethOpen } from "react-icons/fa";
import { GiToothbrush, GiWisdom } from "react-icons/gi";
import { BsFillHeartPulseFill } from "react-icons/bs";

export default function Services() {
  const services = [
    {
      name: "Teeth Whitening",
      desc: "Brighten your smile with safe and effective whitening treatments.",
      icon: <GiToothbrush className="text-5xl text-blue-500" />,
    },
    {
      name: "Root Canal",
      desc: "Gentle and pain-free root canal procedures with modern equipment.",
      icon: <FaTeeth className="text-5xl text-blue-500" />,
    },
    {
      name: "Dental Implants",
      desc: "Permanent, natural-looking implants for missing teeth.",
      icon: <FaTooth className="text-5xl text-blue-500" />,
    },
    {
      name: "Braces",
      desc: "Align and straighten your teeth for a confident, healthy smile.",
      icon: <FaTeethOpen className="text-5xl text-blue-500" />, // Updated braces-like icon
    },
    {
      name: "Oral Surgery",
      desc: "Expert surgical procedures for wisdom teeth and other dental issues.",
      icon: <GiWisdom className="text-5xl text-blue-500" />,
    },
    {
      name: "Gum Treatment",
      desc: "Keep your gums healthy and prevent gum disease with professional care.",
      icon: <BsFillHeartPulseFill className="text-5xl text-blue-500" />,
    },
  ];

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
        <p className="text-gray-600 mb-12">
          Providing comprehensive dental care with modern technology and expert hands.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{service.name}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




