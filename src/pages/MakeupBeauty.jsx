import { motion } from "framer-motion";

const showcaseImages = [
  {
    id: 1,
    src: "/runway.jpg",
    title: "Runway Radiance",
    desc: "Experience our signature luxury beauty transformations."
  },
  {
    id: 2,
    src: "/Timeless.jpg",
    title: "Timeless Elegance",
    desc: "Elevating classic beauty into unforgettable moments."
  },
  {
    id: 3,
    src: "/Bold Couture.jpg",
    title: "Bold Couture",
    desc: "Modern, edgy looks that make a statement."
  },
  {
    id: 4,
    src: "/Glamour Glow.jpg",
    title: "Glamour Glow",
    desc: "Radiant finishes for red carpet perfection."
  },
  {
    id: 5,
    src: "/Sophisticated Chic.jpg",
    title: "Sophisticated Chic",
    desc: "Subtle luxury meets refined artistry."
  },
  {
    id: 6,
    src: "/Iconic Allure.jpg",
    title: "Iconic Allure",
    desc: "Transforming beauty into immersive experiences."
  }
];


export default function LuxuryMakeupBeauty() {
  return (
    <main className="bg-black text-white font-serif overflow-hidden">
   <section className="relative h-screen flex items-center justify-center text-center bg-black overflow-hidden">
      {/* === Background Image === */}
      <div className="absolute inset-0">
        <img
          src="/luxury-makeup.png"
          alt="Luxury Makeup Model"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/70" />
      </div>

      {/* === Floating Golden Glow === */}
      <motion.div
        className="absolute -top-1/2 left-1/2 w-[1400px] h-[1400px] rounded-full bg-gradient-to-tr from-yellow-500/20 via-yellow-400/10 to-transparent blur-3xl -translate-x-1/2"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 160, ease: "linear" }}
      />

      {/* === Floating Sparkles === */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rotate-45 bg-gradient-to-tr from-yellow-200 via-yellow-400 to-white shadow-[0_0_15px_rgba(255,215,0,0.7)]"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 0.5,
            }}
            animate={{
              y: [null, -100],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 6 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* === Hero Content (Centered) === */}
      <div className="relative z-10 max-w-3xl px-6">
        <motion.h1
          className="text-5xl md:text-7xl font-light uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-500 drop-shadow-[0_0_40px_rgba(255,215,0,0.6)]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          The Art of Luxury Beauty
        </motion.h1>

       <motion.p
  className="mt-6 text-gray-200 text-lg md:text-xl leading-relaxed"
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.3, delay: 0.3 }}
>
  Redefining beauty with{" "}
  <span className="text-yellow-400">elegance</span>,{" "}
  <span className="text-yellow-400">precision</span>, and timeless{" "}
  <span className="text-yellow-400">artistry</span>. At{" "}
  <span className="text-yellow-400">La Luxe</span>, every detail is curated
  with care — from the softest brushstroke to the boldest finish —
  transforming makeup into an{" "}
  <span className="text-yellow-400">immersive experience</span> that
  celebrates individuality, sophistication, and the luxury of feeling truly
  unforgettable.
</motion.p>


        <motion.a
          href="#services"
          className="mt-10 inline-block px-10 py-4 rounded-full bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 text-black font-semibold text-lg shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.9)] transition-transform duration-300"
          whileHover={{ y: -4 }}
        >
          Discover Luxury
        </motion.a>
      </div>
    </section>


      {/* === ABOUT PHILOSOPHY === */}
       <section className="grid md:grid-cols-2 gap-16 items-center px-10 py-28 max-w-7xl mx-auto relative">
      {/* === Left: Text === */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl md:text-6xl font-serif tracking-wide mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-500">
          Our Philosophy
        </h2>

        <p className="text-gray-300 leading-relaxed mb-6 text-lg">
          Beauty is more than appearance — it’s an <span className="text-yellow-400">experience</span>.  
          At <span className="text-yellow-400">La Luxe</span>, we merge <em>artistry</em> and <em>innovation</em>  
          to craft looks that transcend trends and become timeless.
        </p>

        <p className="text-gray-400 italic mb-8">
          “Luxury is not just seen, it’s felt — in every detail, every stroke, every finish.”
        </p>

        <button className="px-8 py-4 border border-yellow-400 text-yellow-400 font-semibold hover:bg-yellow-400 hover:text-black transition rounded-full shadow-[0_0_20px_rgba(255,215,0,0.3)]">
          Learn More
        </button>
      </motion.div>

      {/* === Right: Image with Overlay === */}
      <motion.div
        className="relative rounded-3xl overflow-hidden shadow-2xl"
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <img
          src="/luxury-beauty.png"
          alt="Luxury Makeup"
          className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700"
        />
        {/* Golden overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        {/* Decorative glow */}
        <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-yellow-500/20 blur-3xl rounded-full" />
      </motion.div>
    </section>

      {/* === LUXURY SERVICES === */}
       {/* === SERVICES === */}
      <section className="py-28 px-10 bg-gradient-to-b from-black via-gray-900 to-black relative">
        {/* Soft glow accent */}
        <div className="absolute -top-20 left-1/3 w-[800px] h-[800px] bg-yellow-500/10 blur-3xl rounded-full" />

        <h2 className="text-center text-5xl md:text-6xl font-serif tracking-wide mb-20 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-500">
          Luxury Services
        </h2>

        <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
          {[
            {
              title: "Makeup Artistry",
              desc: "Red-carpet ready looks tailored for weddings, fashion, and iconic moments.",
              img: "/service1.jpg",
            },
            {
              title: "Luxury Hair Styling",
              desc: "Precision cuts & signature styling inspired by haute couture runways.",
              img: "/service2.jpg",
            },
            {
              title: "Skin Glow Therapy",
              desc: "Exclusive treatments for radiant, camera-ready flawless skin.",
              img: "/service3.jpg",
            },
          ].map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-3xl group border border-yellow-500/20 shadow-lg"
            >
              {/* Background Image */}
              <img
                src={service.img}
                alt={service.title}
                className="w-full h-[400px] object-cover group-hover:scale-110 transition duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/60 transition" />

              {/* Text */}
              <div className="absolute bottom-6 left-6 right-6 text-left">
                <h3 className="text-2xl font-serif text-yellow-400 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    {/* === SHOWCASE UPGRADED === */}
{/* === SHOWCASE UPGRADED === */}
<section className="px-8 py-28 max-w-7xl mx-auto relative">
  <h2 className="text-5xl md:text-6xl font-serif tracking-wide mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-500">
    The Showcase
  </h2>

  <div className="grid md:grid-cols-3 gap-8">
    {showcaseImages.map((item, index) => (
      <motion.div
        key={item.id}
        className="relative rounded-3xl overflow-hidden group shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.1 }}
      >
        <img
          src={item.src}
          alt={item.title}
          className="w-full h-[420px] object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Hover overlay with golden glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 rounded-3xl">
          <div>
            <h3 className="text-xl font-serif text-yellow-400 mb-1 drop-shadow-lg">
              {item.title}
            </h3>
            <p className="text-gray-300 text-sm drop-shadow-md">
              {item.desc}
            </p>
          </div>
        </div>

        {/* Subtle glowing accent */}
        <div className="absolute -bottom-5 -right-5 w-24 h-24 bg-yellow-500/20 blur-3xl rounded-full pointer-events-none" />
      </motion.div>
    ))}
  </div>
</section>



  {/* === EXPERIENCE / PROMISE UPGRADED === */}
<section 
  className="relative py-40 text-center bg-fixed bg-cover bg-center overflow-hidden"
  style={{ backgroundImage: "url('/luxury-experience.jpg')" }}
>
  {/* Dark overlay with subtle gradient for depth */}
  <div className="absolute inset-0 bg-black/70 bg-gradient-to-t from-black/90 via-black/50 to-black/70" />

  {/* Floating soft golden glow */}
  <div className="absolute top-1/3 left-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-3xl rounded-full -translate-x-1/2 animate-animateGlow" />

  <div className="relative z-10 max-w-3xl mx-auto px-6">
    <motion.h2
      className="text-5xl md:text-6xl font-serif font-light text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-500 mb-6 drop-shadow-lg"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
    >
      The Luxury Experience
    </motion.h2>

    <motion.p
      className="text-gray-200 text-lg md:text-xl leading-relaxed mb-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, delay: 0.2 }}
    >
      More than beauty — we craft an immersive, unforgettable journey  
      designed for <span className="text-yellow-400 font-semibold">sophistication</span>,  
      <span className="text-yellow-400 font-semibold">confidence</span>, and  
      <span className="text-yellow-400 font-semibold">grace</span>.
    </motion.p>

    <motion.button
      className="mt-6 px-10 py-4 rounded-full bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 text-black font-semibold text-lg shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:scale-105 hover:shadow-[0_0_40px_rgba(255,215,0,0.9)] transition-transform duration-300"
      whileHover={{ y: -3, scale: 1.03 }}
    >
      Discover More
    </motion.button>
  </div>
</section>

{/* Add keyframes animation in your global CSS or Tailwind config */}
<style>
  {`
    @keyframes animateGlow {
      0%, 100% { transform: translateX(-50%) translateY(0px); opacity: 0.4; }
      50% { transform: translateX(-50%) translateY(-20px); opacity: 0.6; }
    }
    .animate-animateGlow {
      animation: animateGlow 6s ease-in-out infinite;
    }
  `}
</style>


      {/* === CALL TO ACTION === */}
      <section className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-light text-yellow-400 mb-6">
          Ready to Elevate Your Beauty?
        </h2>
        <button className="px-10 py-4 rounded-full bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-300 text-black font-semibold text-lg shadow-[0_0_25px_rgba(255,215,0,0.6)] hover:scale-105 hover:shadow-[0_0_35px_rgba(255,215,0,0.9)] transition-transform duration-300">
          Book Your Session
        </button>
      </section>

      {/* === FOOTER === */}
      <footer className="py-10 text-center border-t border-yellow-500/20 text-gray-400 text-sm">
        <p>© 2025 La Luxe Beauty — Designed for Timeless Elegance</p>
      </footer>
    </main>
  );
}
