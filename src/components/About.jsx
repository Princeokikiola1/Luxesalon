import { motion } from "framer-motion";

export default function About() {
  const team = [
    { name: "Evelyn Carter", role: "Master Stylist", img: "/male4.png" },
    { name: "Marcus Lee", role: "Grooming Specialist", img: "/male.png" },
    { name: "Sophia Reyes", role: "Makeup Artist", img: "/female.png" },
  ];

  const timeline = [
    {
      year: "2008",
      title: "Founded LuxeSalon",
      desc: "Launched with a bold vision: redefining elegance through modern grooming.",
    },
    {
      year: "2015",
      title: "Luxury Innovation",
      desc: "Pioneered gold-infused treatments and futuristic styling techniques.",
    },
    {
      year: "2022",
      title: "Unisex Revolution",
      desc: "Transformed into a unisex hub of grooming, luxury, and technology.",
    },
    {
      year: "2050",
      title: "Salon of the Future",
      desc: "Powered by AI, holographic mirrors, and immersive beauty tech.",
    },
  ];

  return (
    <section id="about" className="relative py-32 bg-black text-center overflow-hidden">
      {/* === Futuristic Grid Background === */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.15)_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* === Floating Orbs === */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400/30 to-white/10 blur-2xl"
          style={{
            top: `${20 + i * 12}%`,
            left: `${10 + i * 15}%`,
          }}
          animate={{ y: [0, -40, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative container mx-auto px-6 max-w-7xl">
        {/* === Title with Scan Effect === */}
        <motion.h2
          className="font-serif text-5xl sm:text-6xl mb-10 font-bold relative inline-block"
          style={{
            background: "linear-gradient(90deg, #FFD700, #ffffff, #FFD700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            position: "relative",
          }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          About LuxeSalon
          {/* Scan Line */}
          <motion.span
            className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.h2>

        {/* === Intro Paragraph === */}
        <motion.p
          className="text-gray-300 leading-relaxed text-xl max-w-3xl mx-auto mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <span className="text-yellow-400 font-semibold">LuxeSalon</span> is
          more than a unisex salon — it’s a glimpse into the{" "}
          <span className="text-white font-semibold">future of beauty</span>.
          Here, artistry meets technology, elegance meets innovation, and every
          experience is designed for{" "}
          <span className="text-yellow-400">luxury that transcends time</span>.
        </motion.p>

        {/* === Stats with Glass Effect === */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mb-28">
          {[
            { number: "15+", label: "Years of Innovation" },
            { number: "1K+", label: "Elite Clients Served" },
            { number: "50+", label: "Luxury Treatments" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-yellow-500/40 shadow-[0_0_30px_rgba(255,215,0,0.3)]"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.2, duration: 0.8 }}
            >
              <h3 className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-3">
                {item.number}
              </h3>
              <p className="text-gray-200">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* === Futuristic Timeline === */}
        <motion.h3
          className="text-3xl font-bold mb-12"
          style={{
            background: "linear-gradient(90deg, #FFD700, #ffffff, #FFD700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Our Journey Through Time
        </motion.h3>

        <div className="relative mx-auto w-full max-w-3xl mb-28">
          {timeline.map((step, i) => (
            <motion.div
              key={i}
              className="relative mb-14 pl-10"
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.3 }}
            >
              {/* Circuit Line */}
              <span className="absolute left-1 top-2 w-0.5 h-full bg-gradient-to-b from-yellow-400 via-yellow-200 to-transparent shadow-[0_0_20px_#FFD700]" />
              {/* Glowing Node */}
              <span className="absolute -left-[14px] top-2 w-6 h-6 bg-yellow-400 rounded-full shadow-[0_0_20px_#FFD700]" />
              <h4 className="text-yellow-400 font-bold text-xl">{step.year}</h4>
              <h5 className="text-white text-2xl font-semibold">
                {step.title}
              </h5>
              <p className="text-gray-300 mt-2 text-base">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* === Futuristic Team Section === */}
        <motion.h3
          className="text-3xl font-bold mb-12"
          style={{
            background: "linear-gradient(90deg, #FFD700, #ffffff, #FFD700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Meet Our Visionaries
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <motion.div
              key={i}
              className="group relative bg-white/5 border border-yellow-400/30 rounded-2xl overflow-hidden backdrop-blur-lg shadow-[0_0_35px_rgba(255,215,0,0.25)] hover:shadow-[0_0_50px_rgba(255,215,0,0.6)] transition-all duration-500"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.2, duration: 0.8 }}
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col items-center justify-end p-6">
                <h4 className="text-xl font-semibold text-yellow-400">
                  {member.name}
                </h4>
                <p className="text-gray-300">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
