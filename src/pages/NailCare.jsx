import { motion } from "framer-motion";

export default function NailCare() {
  return (
    <section className="relative h-screen bg-black flex flex-col items-center justify-center overflow-hidden px-6">
      <motion.div
        className="absolute -top-1/4 left-1/2 w-[1200px] h-[1200px] rounded-full bg-gradient-to-tr from-yellow-500/10 via-yellow-400/5 to-transparent blur-3xl"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
      />
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-yellow-400/70 shadow-[0_0_10px_rgba(255,215,0,0.8)]"
            initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, opacity: 0 }}
            animate={{ y: [null, -80], opacity: [0, 1, 0] }}
            transition={{ duration: 5 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      <motion.h1
        className="text-5xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-white to-yellow-500 mb-6 drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Nail Care
      </motion.h1>

      <motion.p
        className="text-gray-300 text-lg md:text-xl max-w-xl text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        Next-gen manicure and diamond-shine pedicure experiences for radiant nails.
      </motion.p>
    </section>
  );
}
