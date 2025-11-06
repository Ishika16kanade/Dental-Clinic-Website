// /* eslint-disable no-unused-vars */

// import { motion } from "framer-motion";
// const images = [
//   { src: "./gal6.jpg",  desc: "A warm welcome area." },
//   { src: "./img-1.jpg",  desc: "Modern dental chairs." },
//   { src: "/img-04.jpg", desc: "Precision digital imaging." },
//   { src: "/gal9.png",  desc: "Fun & fear-free zone." },
//   { src: "/IMG-06.jpg", desc: "Relaxing ambiance." },
//   { src: "/gal6.jpg",  desc: "Safe & hygienic tools." },
//   { src: "/gal7.jpg",  desc: "Expert dental advice." },
//   { src: "/gal8.jpg",  desc: "Advanced care facilities." },
// ];


// export default function SmallBoxGallery() {
//   return (
//     <section className="relative py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
//       <h2 className="text-4xl font-extrabold text-blue-700 text-center mb-10">
//          Gallery
//       </h2>

//       <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4">
//         {images.map((img, index) => (
//           <motion.div
//             key={index}
//             className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer h-40 sm:h-44 md:h-48"
//             whileHover={{ scale: 1.03 }}
//             transition={{ duration: 0.3 }}
//           >
//             {/* Image */}
//             <img
//               src={img.src}
//               alt={img.title}
//               className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//             />

//             {/* Hover overlay */}
//             <div className="absolute inset-0 bg-blue-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center text-center text-white p-2">
//               <motion.h3
//                 initial={{ y: 10, opacity: 0 }}
//                 whileHover={{ y: 0, opacity: 1 }}
//                 transition={{ duration: 0.3 }}
//                 className="text-base font-semibold"
//               >
//                 {img.title}
//               </motion.h3>
//               <motion.p
//                 initial={{ y: 20, opacity: 0 }}
//                 whileHover={{ y: 0, opacity: 1 }}
//                 transition={{ delay: 0.1, duration: 0.3 }}
//                 className="text-xs mt-1"
//               >
//                 {img.desc}
//               </motion.p>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Decorative shapes */}
//       <div className="absolute -top-20 -left-10 w-72 h-72 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
//       <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 animate-pulse"></div>
//     </section>
//   );
// }




/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";

const images = [
    { src: "/gal9.png", desc: "Fun & fear-free zone." },
  { src: "./gal6.jpg", desc: "A warm welcome area." },
  { src: "./img-1.jpg", desc: "Modern dental chairs." },
  { src: "/img-04.jpg", desc: "Precision digital imaging." },
  { src: "/IMG-06.jpg", desc: "Relaxing ambiance." },
  { src: "/gal7.jpg", desc: "Expert dental advice." },
  { src: "/gal8.jpg", desc: "Advanced care facilities." },
  { src: "/gal10.png", desc: "Digital Smile Design." },
  { src: "/img-03.jpg", desc: "Painless root canal treatment." },
  { src: "/img-05.jpg", desc: "Cosmetic dentistry solutions." },
    { src: "/gal6.jpg", desc: "Safe & hygienic tools." },

  { src: "/gal10.jpg", desc: "Comfort-focused environment." },
];

export default function SmallBoxGallery() {
  const [visibleCount, setVisibleCount] = useState(8); // 🟢 initially show 8 images

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4); // show 4 more each click
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <h2 className="text-4xl font-extrabold text-blue-700 text-center mb-10">
        Gallery
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4">
        {images.slice(0, visibleCount).map((img, index) => (
          <motion.div
            key={index}
            className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer h-40 sm:h-44 md:h-48"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={img.src}
              alt={img.desc}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-blue-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center text-center text-white p-2">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="text-xs mt-1"
              >
                {img.desc}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More button */}
      {visibleCount < images.length && (
        <div className="text-center mt-10">
          <button
            onClick={handleLoadMore}
            className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition"
          >
            More
          </button>
        </div>
      )}

      {/* Decorative shapes */}
      <div className="absolute -top-20 -left-10 w-72 h-72 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 animate-pulse"></div>
    </section>
  );
}
