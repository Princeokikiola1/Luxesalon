import { Scissors, Sparkles, Bath, Hand } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: <Scissors size={46} />,
    name: "Hair Styling",
    desc: "Precision cuts, nano-tech treatments & future-ready styles.",
    path: "/hair-styling", // use path for navigation
  },
  {
    icon: <Bath size={46} />,
    name: "Spa & Wellness",
    desc: "Immersive therapies & gold-infused rejuvenation pods.",
    path: "/spa-wellness",
  },
  {
    icon: <Sparkles size={46} />,
    name: "Makeup & Beauty",
    desc: "Holographic artistry crafted for every occasion.",
    path: "/makeup-beauty",
  },
  {
    icon: <Hand size={46} />,
    name: "Nail Care",
    desc: "Next-gen manicure & diamond-shine pedicure experiences.",
    path: "/nail-care",
  },
];

export default function Services() {
  const navigate = useNavigate(); // React Router navigation

  return (
    <section className="relative py-28 bg-black text-center overflow-hidden">
      {/* Golden halo glow */}
      <motion.div
        className="absolute -top-1/4 left-1/2 w-[1200px] h-[1200px] rounded-full bg-gradient-to-tr from-yellow-500/10 via-yellow-400/5 to-transparent blur-3xl"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        style={{ transformOrigin: "center" }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-yellow-400/70 shadow-[0_0_10px_rgba(255,215,0,0.8)]"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: [null, -80],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.h2
          className="font-serif text-4xl md:text-5xl mb-20 tracking-wide bg-gradient-to-r from-yellow-500 via-white to-yellow-500 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our Futuristic Services
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((s, i) => (
            <motion.div
              key={s.name}
              onClick={() => navigate(s.path)} // navigate to page
              className="cursor-pointer group relative p-10 rounded-2xl bg-gradient-to-b from-zinc-900/80 to-black/90 border border-yellow-500/30 shadow-[0_0_30px_rgba(255,215,0,0.2)] hover:shadow-[0_0_50px_rgba(255,215,0,0.6)] transition overflow-hidden"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
            >
              {/* Holographic hover border */}
              <motion.div
                className="absolute inset-0 rounded-2xl border border-yellow-400/40 opacity-0 group-hover:opacity-100"
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />

              {/* Futuristic scan line */}
              <motion.div
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent opacity-0 group-hover:opacity-100"
                initial={{ y: "-100%" }}
                whileHover={{ y: ["-100%", "200%"] }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />

              {/* Icon animation */}
              <motion.div
                className="text-yellow-400 mb-6 flex justify-center"
                animate={{ scale: [1, 1.15, 1], rotate: [0, 8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.3, rotate: 360 }}
              >
                {s.icon}
              </motion.div>

              <h3 className="text-xl font-semibold mb-3 text-white tracking-wide">{s.name}</h3>
              <p className="text-gray-400 group-hover:text-gray-100 transition leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
