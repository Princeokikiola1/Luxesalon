import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const gallery = [
  { src: "/Precision Hair Styling.jpg", caption: "Precision Hair Styling" },
  { src: "/Luxury Spa Escape.jpg", caption: "Luxury Spa Escape" },
  { src: "/Timeless Beauty Artistry.jpg", caption: "Timeless Beauty Artistry" },
  { src: "/Futuristic Grooming.jpg", caption: "Futuristic Grooming" },
  { src: "/Royal Nail Perfection.jpg", caption: "Royal Nail Perfection" },
  { src: "/Unisex Elegance.jpg", caption: "Unisex Elegance" },
];

export default function Gallery() {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  // Auto-cycle slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % gallery.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setActive((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const nextSlide = () => {
    setActive((prev) => (prev + 1) % gallery.length);
  };

  return (
    <section
      id="gallery"
      className="relative py-24 bg-black overflow-hidden select-none"
    >
      {/* 🌌 Parallax glow layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-yellow-900/20 z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,215,0,0.15)_0%,transparent_70%)] animate-pulseGlow" />

      {/* ✨ Floating particles */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-70 animate-floatParticle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${4 + Math.random() * 6}s`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Heading */}
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-16 bg-gradient-to-r from-yellow-400 via-white to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(255,215,0,1)]">
          Luxe Visuals of Tomorrow
        </h2>

        {/* Slideshow */}
        <div
          className="relative w-full h-[30rem] rounded-2xl overflow-hidden border border-yellow-400/40 shadow-[0_0_60px_rgba(255,215,0,0.5)] perspective-1000"
        >
          {gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: i === active ? 1 : 0 }}
              transition={{ duration: 1 }}
              className={`absolute inset-0 ${i === active ? "z-10" : "z-0"}`}
            >
              <motion.img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover cursor-pointer"
                whileHover={{ scale: 1.05, rotateY: 5, rotateX: -3 }}
                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                onClick={() => setLightbox(true)}
              />

              <div className="absolute inset-0 border-2 border-yellow-400/40 rounded-2xl pointer-events-none animate-pulseGlow" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/90 to-transparent animate-scan" />

              <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : 20 }}
                transition={{ duration: 1.2 }}
              >
                <p className="px-6 py-3 bg-white/10 backdrop-blur-md border border-yellow-400/50 rounded-xl text-yellow-300 text-xl md:text-2xl font-semibold tracking-wide shadow-[0_0_20px_rgba(255,215,0,0.8)] animate-holoText">
                  {item.caption}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center mt-6 space-x-3">
          {gallery.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-3 h-3 rounded-full transition ${
                active === i
                  ? "bg-yellow-400 shadow-[0_0_15px_rgba(255,215,0,1)] scale-110"
                  : "bg-gray-600"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox fullscreen carousel */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
          >
            <motion.img
              key={active}
              src={gallery[active].src}
              alt="Fullscreen view"
              className="max-w-90vw max-h-[90vh] object-contain rounded-2xl border border-yellow-400/40 shadow-[0_0_60px_rgba(255,215,0,0.7)]"
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.5 }}
            />

            {/* Left/Right arrows */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/30 hover:bg-black/50 text-yellow-400"
            >
              <ChevronLeft size={30} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/30 hover:bg-black/50 text-yellow-400"
            >
              <ChevronRight size={30} />
            </button>

            {/* Close button */}
            <button
              onClick={() => setLightbox(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-black/30 hover:bg-black/50 text-yellow-400"
            >
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Extra animations */}
      <style>{`
        .animate-scan { animation: scan 3s linear infinite; }
        @keyframes scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(400%); } }
        .animate-holoText { animation: holoText 7s ease-in-out infinite; }
        @keyframes holoText { 0%, 100% { opacity: 0; transform: translateY(20px) scale(0.95); } 20%, 80% { opacity: 1; transform: translateY(0) scale(1); } }
        .animate-pulseGlow { animation: pulseGlow 5s ease-in-out infinite; }
        @keyframes pulseGlow { 0%,100% { box-shadow: 0 0 25px rgba(255,215,0,0.2); } 50% { box-shadow: 0 0 70px rgba(255,215,0,0.7); } }
        .animate-floatParticle { animation: floatParticle linear infinite; }
        @keyframes floatParticle { 0% { transform: translateY(0) scale(1); opacity:0.8 } 50% { transform: translateY(-30px) scale(1.3); opacity:1 } 100% { transform: translateY(0) scale(1); opacity:0.8 } }
      `}</style>
    </section>
  );
}
