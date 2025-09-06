import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const BookingForm = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Track mouse for subtle parallax
  const handleMouseMove = (e) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 30,
      y: (e.clientY / window.innerHeight - 0.5) * 30,
    });
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-black text-white overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background gradients and ambient glows */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black via-gray-900 to-black z-0"></div>
      <div className="absolute -top-20 left-1/2 w-[600px] h-[600px] rounded-full bg-yellow-400/10 blur-3xl -translate-x-1/2 animate-pulseGlow"></div>
      <div className="absolute -bottom-20 right-1/3 w-[400px] h-[400px] rounded-full bg-white/5 blur-2xl animate-pulseGlow"></div>

      {/* Floating particles */}
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-yellow-400/30"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ y: [0, -10, 0], opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10 container mx-auto px-6 max-w-2xl text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-12 bg-gradient-to-r from-yellow-400 via-white to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,215,0,0.95)]">
          Book Your Appointment
        </h2>

        {/* Form Card with parallax */}
        <motion.div
          className="relative bg-black/80 border border-yellow-400/50 rounded-3xl shadow-[0_0_60px_rgba(255,215,0,0.5)] p-8 md:p-12"
          style={{
            transform: `translate(${mouse.x / 2}px, ${mouse.y / 2}px)`,
          }}
          transition={{ type: "spring", stiffness: 60, damping: 20 }}
        >
          <form className="grid gap-6 text-left">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-4 border border-yellow-400/50 bg-black/70 rounded-lg placeholder-yellow-300 text-white focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-4 border border-yellow-400/50 bg-black/70 rounded-lg placeholder-yellow-300 text-white focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full p-4 border border-yellow-400/50 bg-black/70 rounded-lg placeholder-yellow-300 text-white focus:ring-2 focus:ring-yellow-400 outline-none"
            />
            <textarea
              placeholder="Your Message / Service Request"
              className="w-full p-4 border border-yellow-400/50 bg-black/70 rounded-lg h-32 placeholder-yellow-300 text-white focus:ring-2 focus:ring-yellow-400 outline-none"
            ></textarea>
            <button className="bg-yellow-400 text-black py-4 rounded-lg font-semibold hover:bg-yellow-500 transition shadow-[0_0_25px_rgba(255,215,0,0.9)]">
              Submit Request
            </button>
          </form>
        </motion.div>

        {/* Extra futuristic decorations */}
        <div className="absolute top-0 left-1/2 w-[500px] h-[500px] rounded-full border border-yellow-400/20 blur-xl -translate-x-1/2 mix-blend-overlay animate-spin-slow pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/2 w-[400px] h-[400px] rounded-full border border-white/10 blur-xl translate-x-1/2 mix-blend-overlay animate-spin-slow-reverse pointer-events-none"></div>
      </div>

      <style>{`
        .animate-pulseGlow {
          animation: pulseGlow 6s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.6; }
        }
        .animate-spin-slow {
          animation: spin 60s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spinReverse 60s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
};

export default BookingForm;
