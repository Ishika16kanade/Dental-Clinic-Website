import { motion } from "framer-motion";

const images = ["/clinic1.jpg", "/clinic2.jpg", "/clinic3.jpg", "/clinic4.jpg"];

export default function Gallery() {
  return (
    <div className="relative snap-start py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <h2 className="text-4xl font-extrabold text-blue-700 text-center mb-12">
        Clinic Gallery
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer w-full h-64 sm:h-72 lg:h-80"
          >
            <img
              src={img}
              alt={`Clinic ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-500"
            />
            <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md">
              <img src="/tooth-icon.png" alt="Tooth" className="w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Decorative shapes */}
      <div className="absolute -top-16 -left-10 w-64 h-64 bg-blue-200 rounded-full opacity-20 animate-pulse z-0"></div>
      <div className="absolute -bottom-16 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 animate-pulse z-0"></div>

      {/* Wave separator */}
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#2563EB"
          fillOpacity="0.1"
          d="M0,160L48,165.3C96,171,192,181,288,197.3C384,213,480,235,576,218.7C672,203,768,149,864,144C960,139,1056,181,1152,186.7C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        ></path>
      </svg>
    </div>
  );
}
