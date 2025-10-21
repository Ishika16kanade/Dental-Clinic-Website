import { motion } from "framer-motion";

export default function ServiceCard({ title, desc, img }) {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
      whileHover={{ scale: 1.05 }}
    >
      <img src={img} alt={title} className="w-20 h-20 mb-4" />
      <h3 className="text-xl font-bold text-blue-700 mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}
