import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  { name: "Amara O.", text: "The best salon experience I’ve ever had. Pure luxury!", img: "/avatar.jpg" },
  { name: "James T.", text: "Professional staff and premium services. Highly recommended.", img: "/avatar.jpg" },
  { name: "Sophia L.", text: "I felt like royalty from start to finish. Incredible ambiance.", img: "/avatar.jpg" },
  { name: "Liam R.", text: "Next-level salon luxury. Truly futuristic!", img: "/avatar.jpg" },
  { name: "Olivia K.", text: "Every visit feels like a VIP experience.", img: "/avatar.jpg" },
  { name: "Noah W.", text: "Innovative treatments and ultra-modern vibe.", img: "/avatar.jpg" },
  { name: "Ava P.", text: "Luxurious and serene. Perfect escape.", img: "/avatar.jpg" },
  { name: "Ethan M.", text: "A futuristic take on personal care. Loved it!", img: "/avatar.jpg" },
  { name: "Isabella C.", text: "Stylish, precise, and pure indulgence.", img: "/avatar.jpg" },
  { name: "Mason K.", text: "High-tech treatments with luxury touch.", img: "/avatar.jpg" },
  { name: "Mia S.", text: "Top-tier salon, truly one-of-a-kind.", img: "/avatar.jpg" },
  { name: "Lucas T.", text: "The ultimate grooming experience.", img: "/avatar.jpg" },
  { name: "Charlotte R.", text: "Feels like stepping into the future.", img: "/avatar.jpg" },
  { name: "Logan H.", text: "Sophisticated, futuristic, and relaxing.", img: "/avatar.jpg" },
  { name: "Amelia V.", text: "Every detail exudes luxury and precision.", img: "/avatar.jpg" },
];

export default function FuturisticTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    const timer = setInterval(() => setCurrentIndex((prev) => (prev + 1) % testimonials.length), 6000);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(timer);
    };
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const handleMouseMove = (e) => {
    const x = (e.clientX / screenWidth - 0.5) * 40; // parallax
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    setMouseX(x);
    setMouseY(y);
  };

  // Compute 3 visible cards
  const getIndices = () => {
    const left = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const center = currentIndex;
    const right = (currentIndex + 1) % testimonials.length;
    return [left, center, right];
  };

  const [leftIdx, centerIdx, rightIdx] = getIndices();

  return (
    <section
      className="relative py-24 md:py-32 bg-black overflow-hidden perspective-1500"
      onMouseMove={handleMouseMove}
    >
      {/* Background ambient gradient + floating particles */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black z-0 animate-bgShift"></div>
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-yellow-400/30"
          style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
          animate={{ y: [0, -15, 0], opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-12 md:mb-16">
          What Our Clients Say
        </h2>

        <div className="relative flex justify-center items-center gap-6 md:gap-10">
          {[leftIdx, centerIdx, rightIdx].map((idx, i) => {
            const t = testimonials[idx];
            const isCenter = i === 1;
            const scale = isCenter ? 1 : 0.8;
            const zIndex = isCenter ? 20 : 10;
            const opacity = isCenter ? 1 : 0.6;
            const rotateY = (mouseX / 50) * (isCenter ? 8 : 4);
            const rotateX = -(mouseY / 50) * (isCenter ? 8 : 4);

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity, y: 0, scale, rotateY, rotateX }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8 }}
                className="bg-black/85 border border-yellow-400/40 rounded-3xl shadow-[0_0_80px_rgba(255,215,0,0.25)] flex flex-col items-center px-6 py-8 cursor-pointer max-w-xs md:max-w-sm"
                style={{ zIndex }}
              >
                {/* Neon glow scanline */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/80 to-transparent animate-scan"></div>
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-24 h-24 md:w-28 md:h-28 rounded-full border-2 border-yellow-400 shadow-lg object-cover mb-4"
                />
                <p className="text-yellow-200 italic text-sm md:text-base mb-2 text-center">
                  “{t.text}”
                </p>
                <h3 className="text-yellow-400 font-semibold text-md md:text-lg">{t.name}</h3>
              </motion.div>
            );
          })}
        </div>

        {/* Navigation buttons */}
        <div className="mt-12 flex justify-center gap-6">
          <button
            onClick={prev}
            className="px-5 py-2 md:px-6 md:py-3 border border-yellow-400 rounded-full hover:bg-yellow-400 hover:text-black transition shadow-lg"
          >
            Prev
          </button>
          <button
            onClick={next}
            className="px-5 py-2 md:px-6 md:py-3 border border-yellow-400 rounded-full hover:bg-yellow-400 hover:text-black transition shadow-lg"
          >
            Next
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bgShift {
          0% { background-position: 0 0; }
          100% { background-position: 200% 200%; }
        }
        .animate-bgShift {
          animation: bgShift 30s linear infinite alternate;
        }
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-scan {
          animation: scan 2.5s linear infinite;
        }
      `}</style>
    </section>
  );
}
