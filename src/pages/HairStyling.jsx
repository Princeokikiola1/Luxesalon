import { useState, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {Scissors, Sparkles, Hand, Droplet, Star, Zap , X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../components/Button";
// import { X, ChevronLeft, ChevronRight } from "lucide-react";

// const categories = ["All", "Men", "Women", "Bridal", "Special Events"];

// ==========================
// ANIMATION VARIANTS
// ==========================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
  exit: { opacity: 0, transition: { staggerChildren: 0.1, staggerDirection: -1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -30, transition: { duration: 0.3 } },
};

// ==========================
// DATA CONFIG
// ==========================
const heroLevels = [
  {
    img: "cuts.png",
    title: "Signature Cuts",
    desc: "Sharp, stylish, and tailored haircuts for both men and women — crafted to highlight your individuality.",
    btn: "Book Your Cut",
    link: "#cuts",
  },
  {
    img: "/glam.png",
    title: "Next-Level Styling",
    desc: "From textured waves to sleek finishes, futuristic styling techniques for everyday wear or special events.",
    btn: "Style Me",
    link: "#styling",
  },
  {
    img: "/highlights.png",
    title: "Color & Highlights",
    desc: "Vibrant colors, balayage, fades, and subtle tones — personalized looks for men and women.",
    btn: "Try New Colors",
    link: "#color",
  },
  {
    img: "/care.png",
    title: "Grooming & Care",
    desc: "Luxury beard trims, nourishing treatments, and revitalizing hair spa experiences for ultimate care.",
    btn: "Refresh Now",
    link: "#grooming",
  },
  {
    img: "/fashion.png",
    title: "Elite Fashion Looks",
    desc: "Runway-inspired, futuristic hairstyles designed for those who dare to stand out.",
    btn: "Go Elite",
    link: "#elite",
  },
];

const maleStyles = [
  { img: "/male1.webp", name: "Precision Haircuts", desc: "Modern, classic, and edgy haircuts tailored for every look." },
  { img: "/male2.webp", name: "Styling & Texture", desc: "Nano-tech styling for volume, texture, and effortless shine." },
  { img: "/male3.webp", name: "Beard & Grooming", desc: "Luxury beard trims, shaves, and maintenance services." },
  { img: "/male4.webp", name: "Color & Highlights", desc: "Subtle tones and bold highlights designed to enhance your style." },
];
// ==========================
// Female Styles Data
// ==========================
const femaleStyles = [
  {
    img: "/female1.webp",
    name: "Custom Haircuts",
    desc: "Trendy and elegant cuts that complement your personality.",
  },
  {
    img: "/female2.webp",
    name: "Styling & Treatments",
    desc: "Advanced treatments & holographic styling for every occasion.",
  },
  {
    img: "/female3.webp",
    name: "Hair Spa",
    desc: "Deep nourishment with gold-infused rejuvenating treatments.",
  },
  {
    img: "/female.png",
    name: "Color & Highlights",
    desc: "Next-gen coloring techniques for luminous, vibrant results.",
  },
];

const galleryImages = [
  // ========================
  // Men
  // ========================
  { src: "/Modern Fade.jpg", title: "Modern Fade", desc: "Sharp & clean cut", category: "Men" },
  { src: "/Textured Crop.jpg", title: "Textured Crop", desc: "Casual yet stylish", category: "Men" },
  { src: "/Slick Back.jpg", title: "Slick Back", desc: "Classic modern elegance", category: "Men" },
  { src: "/Beard & Hair Combo.jpg", title: "Beard & Hair Combo", desc: "Full grooming session", category: "Men" },
  { src: "/Pompadour..jpg", title: "Pompadour", desc: "Classic elevated look", category: "Men" },

  // ========================
  // Women
  // ========================
  { src: "/Custom Haircuts.jpg", title: "Custom Haircuts", desc: "Trendy and elegant cuts that complement your personality.", category: "Women" },
  { src: "/Textured Cropf.jpg", title: "Styling & Treatments", desc: "Advanced treatments & holographic styling for every occasion.", category: "Women" },
  { src: "/Hair Spa.jpg", title: "Hair Spa", desc: "Deep nourishment with gold-infused rejuvenating treatments.", category: "Women" },
  { src: "/Color.jpg", title: "Color & Highlights", desc: "Next-gen coloring techniques for luminous, vibrant results.", category: "Women" },
  { src: "/Glamf.jpg", title: "Glam Waves", desc: "Luxury styling", category: "Women" },
  { src: "/Sleek Bob.jpg", title: "Sleek Bob", desc: "Chic & contemporary", category: "Women" },
  { src: "/Voluminous.jpg", title: "Voluminous Curls", desc: "Bounce & shine", category: "Women" },
  { src: "/Pixie.jpg", title: "Pixie Cut", desc: "Edgy & bold look", category: "Women" },
  { src: "/Hollywood.jpg", title: "Hollywood Waves", desc: "Glamorous curls", category: "Women" },

  // ========================
  // Bridal
  // ========================
  { src: "/Bridal Updo.jpg", title: "Bridal Updo", desc: "Elegant wedding look", category: "Bridal" },
  { src: "/Romantic Braids.jpg", title: "Romantic Braids", desc: "Soft and timeless", category: "Bridal" },
  { src: "/Classic Chignon.jpg", title: "Classic Chignon", desc: "Sophisticated style", category: "Bridal" },

  // ========================
  // Special Events
  // ========================
  { src: "/Runway Look.jpg", title: "Runway Look", desc: "Futuristic bold style", category: "Special Events" },
  { src: "/Gala Waves.jpg", title: "Gala Waves", desc: "Red carpet ready", category: "Special Events" },
  { src: "/Avant-Garde.jpg", title: "Avant-Garde", desc: "High fashion editorial", category: "Special Events" },



];

const processSteps = [
  {
    title: "Consultation",
    desc: "We begin by understanding your style preferences, hair type, and lifestyle to tailor a perfect look.",
    icon: <Scissors size={32} />,
  },
  {
    title: "Scalp & Hair Analysis",
    desc: "Our experts examine your scalp and hair health to recommend the best treatments and products.",
    icon: <Droplet size={32} />,
  },
  {
    title: "Precision Cut",
    desc: "Using cutting-edge techniques, we sculpt your hair for a perfect, tailored haircut that suits your features.",
    icon: <Sparkles size={32} />,
  },
  {
    title: "Color & Highlights",
    desc: "Optional next-gen coloring with vibrant, luminous results tailored to your desired style.",
    icon: <Zap  size={32} />,
  },
  {
    title: "Hair Treatments",
    desc: "Deep conditioning, hydration, and rejuvenating treatments using premium, gold-infused products.",
    icon: <Star size={32} />,
  },
  {
    title: "Styling & Finish",
    desc: "Advanced styling techniques and nano-tech products are used to ensure your hair looks flawless all day.",
    icon: <Hand size={32} />,
  },
  {
    title: "Final Consultation & Tips",
    desc: "We provide maintenance tips and product recommendations to keep your hair looking salon-fresh between visits.",
    icon: <Scissors size={32} />,
  },
];

// ==========================
// MAIN COMPONENT
// ==========================
export default function HairStyling() {
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroLevels.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-black text-white overflow-hidden font-sans">
      <GradientGlows />
      <Hero currentHero={currentHero} setCurrentHero={setCurrentHero} />
      {heroLevels.map((level, idx) => (
        <Levels key={idx} level={level} />
      ))}
      <Process />
     <Gallery galleryImages={galleryImages} />
      <CallToAction />
    </section>
  );
}

// ==========================
// HERO
// ==========================
function Hero({ currentHero, setCurrentHero }) {
  const hero = heroLevels[currentHero];
  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between px-6 md:px-20 pt-32 md:pt-40 min-h-[calc(100vh-96px)] overflow-hidden">
      {/* Background particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-70 blur-[1px]"
          style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
          animate={{
            x: [0, (Math.random() - 0.5) * 80],
            y: [0, (Math.random() - 0.5) * 80],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Left text */}
      <div className="relative z-10 text-left max-w-2xl space-y-6">
        <motion.h1
          key={hero.title}
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {hero.title}
        </motion.h1>

        <motion.p
          key={hero.desc}
          className="text-gray-300 text-lg md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {hero.desc}
        </motion.p>

        <motion.a
          href={hero.link}
          key={hero.btn}
          className="inline-block px-10 py-4 bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-semibold rounded-full text-lg shadow-lg hover:scale-105 hover:shadow-yellow-500/50 transition"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {hero.btn}
        </motion.a>

        {/* Progress bar */}
        <div className="flex gap-3 mt-10">
          {heroLevels.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentHero(index)}
              className="relative flex-1 h-1 bg-gray-700 rounded-full overflow-hidden cursor-pointer"
            >
              {currentHero === index && (
                <motion.div
                  key={currentHero}
                  className="absolute left-0 top-0 h-full bg-yellow-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 6, ease: "linear" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right image */}
      <motion.div
        key={hero.img}
        className="relative w-full md:w-[55%] h-[85vh] rounded-3xl overflow-hidden z-10"
        initial={{ opacity: 0, scale: 1.05, x: 100 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      >
        <img src={hero.img} alt={hero.title} className="w-full h-full object-cover" />
      </motion.div>
    </div>
  );
}


// ==========================
// LEVELS WITH TAB + STAGGER
// ==========================
function Levels({ level }) {
  const [tab, setTab] = useState("men");
  const styles = tab === "men" ? maleStyles : femaleStyles;

  return (
    <section
      id={level.link.replace("#", "")}
      className="relative z-10 flex items-center justify-center px-6 md:px-20 py-20"
    >
      <motion.div
        className="w-full max-w-6xl aspect-square rounded-2xl bg-gradient-to-br from-gray-900/90 to-black/90 shadow-2xl border border-gray-800 p-10 flex flex-col items-center justify-between"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {/* Heading */}
        <div className="text-center space-y-4">
          <SectionHeading text={level.title} />
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">{level.desc}</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mt-8 mb-8">
          <Button variant={tab === "men" ? "default" : "outline"} onClick={() => setTab("men")} className="rounded-full px-6">
            Men’s Styling
          </Button>
          <Button variant={tab === "women" ? "default" : "outline"} onClick={() => setTab("women")} className="rounded-full px-6">
            Women’s Styling
          </Button>
        </div>

        {/* Styles with stagger + AnimatePresence */}
        <div className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              className="grid md:grid-cols-2 gap-8 w-full"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {styles.map((style, i) => (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,215,0,0.4)" }}
                  className="rounded-xl overflow-hidden bg-gray-800/60 border border-gray-700 aspect-square flex flex-col items-center justify-center p-6 text-center transition-all duration-300"
                >
                  <img src={style.img} alt={style.name} className="w-65 h-65 object-cover rounded-full mb-4" />
                  <h3 className="text-white font-semibold text-xl mb-2">{style.name}</h3>
                  <p className="text-gray-400 text-sm">{style.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <Button className="rounded-full px-8 py-3 text-lg shadow-lg bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:scale-105 transition-transform">
            Book Now
          </Button>
        </div>
      </motion.div>

      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-[600px] h-[600px] bg-yellow-500/20 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}

// ==========================
// PROCESS
// ==========================
function Process() {
  return (
    <div className="py-28 px-6 md:px-20 relative z-10">
      <SectionHeading text="Our Process" />

      <div className="grid md:grid-cols-2 gap-16 max-w-7xl mx-auto">
        {/* === Left: Timeline === */}
        <div className="relative">
          {/* Vertical Glow Line */}
          <div className="absolute left-8 top-0 h-full w-1 bg-gradient-to-b from-yellow-500/40 to-yellow-700/40 rounded-full"></div>

          {processSteps.map((step, i) => (
            <motion.div
              key={i}
              className="relative pl-20 pb-16"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              {/* Icon Marker */}
              <div className="absolute left-0 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 to-yellow-600 text-black shadow-lg">
                {step.icon}
              </div>

              {/* Step Content */}
              <h3 className="text-2xl font-semibold text-white mb-2">
                {i + 1}. {step.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* === Right: Supporting Content === */}
        <div className="flex flex-col justify-center space-y-10">
          {/* Main Heading */}
          <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-snug">
            From <span className="text-yellow-400">Consultation</span> to{" "}
            <span className="text-yellow-400">Perfection</span>
          </h3>

          {/* Intro Paragraph */}
          <p className="text-gray-400 leading-relaxed text-lg md:text-xl">
            Every client’s journey is unique. Our process combines{" "}
            <span className="text-yellow-400 font-semibold">personalized consultation</span>,{" "}
            <span className="text-yellow-400 font-semibold">tailored treatments</span>,{" "}
            <span className="text-yellow-400 font-semibold">precision techniques</span>, and{" "}
            <span className="text-yellow-400 font-semibold">expert guidance</span> — ensuring you leave
            not only looking flawless but feeling confident, empowered, and rejuvenated.
          </p>

          {/* Detailed Highlights */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-300">
            <li className="flex items-start space-x-4">
              <span className="w-4 h-4 mt-2 rounded-full bg-yellow-500 flex-shrink-0"></span>
              <span>
                <strong className="text-white">Personalized Plans:</strong> Each session starts with an in-depth consultation. We analyze your hair type, lifestyle, and personal preferences to craft a custom plan.
              </span>
            </li>
            <li className="flex items-start space-x-4">
              <span className="w-4 h-4 mt-2 rounded-full bg-yellow-500 flex-shrink-0"></span>
              <span>
                <strong className="text-white">Luxury Experience:</strong> Enjoy a calm, comfortable environment with premium amenities, curated lighting, and hand-picked products for the ultimate indulgence.
              </span>
            </li>
            <li className="flex items-start space-x-4">
              <span className="w-4 h-4 mt-2 rounded-full bg-yellow-500 flex-shrink-0"></span>
              <span>
                <strong className="text-white">Expert Stylists:</strong> Decades of experience meet modern techniques. Our team excels in men’s, women’s, and bridal grooming to deliver flawless results.
              </span>
            </li>
            <li className="flex items-start space-x-4">
              <span className="w-4 h-4 mt-2 rounded-full bg-yellow-500 flex-shrink-0"></span>
              <span>
                <strong className="text-white">Beyond Styling:</strong> Every service focuses on self-expression and confidence, ensuring your style reflects your personality while enhancing your lifestyle.
              </span>
            </li>
            <li className="flex items-start space-x-4">
              <span className="w-4 h-4 mt-2 rounded-full bg-yellow-500 flex-shrink-0"></span>
              <span>
                <strong className="text-white">Tailored Treatments:</strong> Hair spa, color therapy, and nourishment treatments are personalized to restore, protect, and enhance your hair’s natural beauty.
              </span>
            </li>
            <li className="flex items-start space-x-4">
              <span className="w-4 h-4 mt-2 rounded-full bg-yellow-500 flex-shrink-0"></span>
              <span>
                <strong className="text-white">Final Touch & Advice:</strong> Post-service styling tips, product recommendations, and maintenance guidance help you sustain your look effortlessly at home.
              </span>
            </li>
          </ul>

          {/* CTA Button */}
          <button className="self-start px-10 py-4 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold text-lg shadow-lg transform transition hover:scale-105">
            Book Your Session
          </button>
        </div>
      </div>
    </div>


  );
}
function Gallery({ galleryImages = [] }) {
  const categories = ["All", "Men", "Women", "Bridal", "Special Events"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const prevImage = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );

  const nextImage = () =>
    setCurrentIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);


  return (
    <div className="py-28 px-6 md:px-20 relative z-10">
      <SectionHeading text="Gallery" />

      {/* === Filter Buttons === */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-medium transition shadow-md ${
              activeCategory === cat
                ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-yellow-500/30"
                : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <motion.div
        layout
        className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6 max-w-7xl mx-auto"
      >
        {filteredImages.map((img, i) => (
          <motion.div
            key={i}
            layout
            className="overflow-hidden rounded-2xl relative group shadow-md hover:shadow-yellow-500/40 transition-all duration-500 cursor-pointer"
            whileHover={{ scale: 1.03, y: -6 }}
            onClick={() => openLightbox(i)}
          >
            <motion.img
              src={img.src}
              alt={img.title}
              className="w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-end p-6">
              <h3 className="text-white font-semibold text-lg">
                {img.title || "Style"}
              </h3>
              <p className="text-gray-300 text-sm">
                {img.desc || "Luxury cut & modern finish"}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* === Lightbox Modal === */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center z-50 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white hover:text-yellow-400"
            >
              <X size={32} />
            </button>

            {/* Main Image with Drag */}
            <motion.img
              key={currentIndex}
              src={filteredImages[currentIndex].src}
              alt={filteredImages[currentIndex].title}
              className="max-h-[75vh] max-w-[85vw] rounded-2xl shadow-2xl object-contain"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -30 }}
              transition={{ duration: 0.4 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(e, { offset, velocity }) => {
                if (offset.x > 100 || velocity.x > 500) prevImage();
                if (offset.x < -100 || velocity.x < -500) nextImage();
              }}
            />

            {/* Caption */}
            <motion.div
              key={`caption-${currentIndex}`}
              className="mt-6 text-gray-200 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <p className="font-semibold text-lg text-white">
                {filteredImages[currentIndex].title}
              </p>
              <p className="text-sm">{filteredImages[currentIndex].desc}</p>
              <span className="text-xs text-gray-400">
                {currentIndex + 1} / {filteredImages.length}
              </span>
            </motion.div>

            {/* Thumbnails Row */}
            <div className="flex gap-3 mt-6 overflow-x-auto px-4 py-2 bg-black/40 rounded-xl">
              {filteredImages.map((thumb, i) => (
                <motion.img
                  key={i}
                  src={thumb.src}
                  alt={thumb.title}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-20 w-28 object-cover rounded-lg cursor-pointer border-2 ${
                    i === currentIndex ? "border-yellow-500" : "border-transparent"
                  }`}
                  whileHover={{ scale: 1.05 }}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-6 text-white hover:text-yellow-400"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-6 text-white hover:text-yellow-400"
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Glow Layer */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center">
        <div className="w-[700px] h-[700px] bg-yellow-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}
// ==========================
// CALL TO ACTION
// ==========================
function CallToAction() {
  return (
    <div className="flex justify-center py-20 relative z-10">
      <a
        href="#contact"
        className="px-12 py-5 bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-semibold rounded-full text-xl shadow-lg hover:scale-110 hover:shadow-yellow-500/50 transition"
      >
        Book Your Styling
      </a>
    </div>
  );
}


// ==========================
// REUSABLES
// ==========================
const SectionHeading = memo(function SectionHeading({ text }) {
  return (
    <motion.h2
      className="text-4xl md:text-5xl font-bold mb-12 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent text-center"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      {text}
    </motion.h2>
  );
});

// Background Glows
function GradientGlows() {
  const glows = Array.from({ length: 3 });
  const colors = ["from-yellow-400/20 to-yellow-600/20", "from-white/10 to-yellow-300/20", "from-zinc-800/50 to-black"];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {glows.map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-96 h-96 rounded-full bg-gradient-to-br ${colors[i]} blur-3xl`}
          style={{ top: `${30 * i}%`, left: `${20 * i}%` }}
          animate={{ x: [0, 50, -50, 0], y: [0, -50, 50, 0], scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
