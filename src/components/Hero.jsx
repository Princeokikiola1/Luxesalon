import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen relative flex items-center justify-center overflow-hidden px-6 md:px-20 bg-black">
      {/* === Soft Gold Gradient Glow === */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-yellow-900/10" />

      {/* === Moving Futuristic Grid Overlay === */}
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,215,0,0.07)_1px,transparent_1px)] bg-[size:100%_60px]"
        animate={{ backgroundPositionY: ["0px", "60px"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* === Futuristic Flowing Golden Waves === */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,215,0,0.08), transparent 70%)",
        }}
        animate={{ backgroundPositionX: ["0%", "100%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 70%, rgba(255,215,0,0.05), transparent 70%)",
        }}
        animate={{ backgroundPositionX: ["100%", "0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {/* === Floating Orbiting Particles === */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-yellow-400"
          style={{
            top: `${50 + Math.sin(i) * 40}%`,
            left: `${50 + Math.cos(i) * 40}%`,
            boxShadow: "0 0 12px #FFD700",
          }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 18 + i * 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* === Left Model (Male) with Futuristic Halo === */}
      <motion.div
        className="hidden md:block absolute bottom-0 left-0 w-1/3 max-w-sm z-10"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-80 h-80 rounded-full border border-yellow-500/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <img
          src="/male.png"
          alt="Male Model"
          className="relative w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.8)]"
        />
      </motion.div>

      {/* === Center Futuristic Content === */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl px-4">
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight font-serif relative"
          style={{
            background: "linear-gradient(to right, #FFD700, #ffffff, #FFD700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Elevating Unisex Luxury Grooming
          <motion.span
            className="absolute -bottom-3 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </motion.h1>

        <motion.p
          className="mb-8 sm:text-base md:text-lg leading-relaxed text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Precision cuts, flawless styling, and gold-infused treatments in a
          futuristic space designed for all. A salon where elegance meets
          innovation.
        </motion.p>

        {/* Futuristic CTA */}
        <motion.a
          href="#contact"
          whileHover={{
            scale: 1.1,
            boxShadow: "0px 0px 60px rgba(255,215,0,1)",
          }}
          className="inline-block px-10 sm:px-14 py-4 sm:py-5 bg-yellow-500 text-black font-semibold rounded-full shadow-[0_0_35px_rgba(255,215,0,0.8)] relative overflow-hidden"
        >
          <span className="relative z-10">Book Your Session</span>
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 1 }}
          />
        </motion.a>
      </div>

      {/* === Right Model (Female) with Futuristic Halo === */}
      <motion.div
        className="hidden md:block absolute bottom-0 right-0 w-1/3 max-w-sm z-10"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-80 h-80 rounded-full border border-yellow-500/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
        </div>
        <img
          src="/female.png"
          alt="Female Model"
          className="relative w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(255,215,0,0.8)]"
        />
      </motion.div>
    </section>
  );
}
