import { motion } from "framer-motion";

// === Variants === //
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: "easeOut" },
  }),
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const zoomIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const rotateIn = {
  hidden: { opacity: 0, rotate: -10 },
  visible: { opacity: 1, rotate: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function SpaWellness() {
  return (
    <div
      className="font-sans text-white scroll-smooth relative"
      style={{
        backgroundImage: "url('/gallery2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Global overlay */}
      <div className="absolute inset-0 bg-black/70 z-0"></div>

      <div className="relative z-10">
        {/* === Hero Section === */}
        <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24">
          <motion.h1
            className="text-5xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-white to-yellow-500 mb-6 text-center drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]"
            initial="hidden"
            animate="visible"
            variants={zoomIn}
          >
            Spa & Wellness
          </motion.h1>

          <motion.p
            className="text-gray-200 text-lg md:text-xl max-w-2xl text-center mb-8"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            Step into a world of serenity where elegance meets rejuvenation. Our spa combines modern wellness science with timeless rituals for an experience unlike any other.
          </motion.p>

          <motion.a
            href="#packages"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full shadow-lg transition-all"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            Explore Packages
          </motion.a>
        </section>

        {/* === About Section === */}
        <section id="about" className="py-24 px-6">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
          >
            <h2 className="text-4xl font-bold text-yellow-500 mb-6">About Gold Spa</h2>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
              At Gold Spa, luxury is more than indulgence — it’s a lifestyle. Our treatments are designed to heal, energize, and beautify using nature’s finest ingredients infused with the power of gold. From signature rituals to holistic therapies, every detail has been perfected to immerse you in tranquility.
            </p>
          </motion.div>
        </section>

        {/* === Services Section === */}
        <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-yellow-500 text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={rotateIn}
          >
            Our Premium Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Gold Facial",
                desc: "Our gold-infused facial revitalizes tired skin, stimulates collagen, and restores a youthful glow with every touch.",
                img: "/facial.jpg",
              },
              {
                title: "Aromatherapy Massage",
                desc: "Indulge in a therapeutic massage with carefully selected oils that ease tension and elevate your mood.",
                img: "/massage.jpg",
              },
              {
                title: "Detox Spa Ritual",
                desc: "A holistic journey that cleanses, hydrates, and energizes, leaving you feeling balanced and renewed.",
                img: "/detox.jpg",
              },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                className="bg-black/70 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeInRight}
              >
                <img src={service.img} alt={service.title} className="w-full h-48 object-cover rounded-xl mb-4" />
                <h3 className="text-2xl font-semibold text-yellow-400 mb-2">{service.title}</h3>
                <p className="text-gray-300">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
{/* === Gallery Section === */}
<section id="gallery" className="py-28 px-6 max-w-7xl mx-auto relative">
  {/* Section Heading */}
  <motion.h2
    className="text-5xl font-bold text-yellow-500 text-center mb-16 tracking-wide drop-shadow-[0_0_25px_rgba(255,215,0,0.6)]"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
  >
    Experience Pure Luxury
  </motion.h2>

  {/* Luxury Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
    {[
      { src: "/Luxury Spa Lounge.jpg", alt: "Luxury spa lounge with golden ambiance" },
      { src: "/Modern .jpg", alt: "Modern treatment room with warm lighting" },
      { src: "/Hydrotherapy.jpg", alt: "Relaxing hydrotherapy pool with candles" },
      { src: "/Aromatherapy.jpg", alt: "Therapist preparing aromatherapy oils" },
      { src: "/Gold-Infused.jpg", alt: "Elegant gold-infused facial treatment" },
      { src: "/Meditation.jpg", alt: "Tranquil meditation and wellness area" },
    ].map((image, i) => (
      <motion.div
        key={i}
        className="relative group overflow-hidden rounded-2xl shadow-2xl border border-yellow-500/30"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.15, duration: 0.8 }}
      >
        {/* Image */}
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-72 object-cover rounded-2xl transform group-hover:scale-110 transition-all duration-700"
        />

        {/* Golden Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Caption */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center opacity-0 group-hover:opacity-100 transition-all duration-500">
          <h3 className="text-xl font-semibold text-yellow-400 drop-shadow-md">{image.alt}</h3>
        </div>
      </motion.div>
    ))}
  </div>
</section>



        {/* === Packages Section === */}
        <section id="packages" className="py-24 px-6 max-w-7xl mx-auto">
          <motion.h2
            className="text-4xl font-bold text-yellow-500 text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={zoomIn}
          >
            Exclusive Packages
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Golden Serenity",
                price: "$199",
                features: ["Gold Facial", "Aromatherapy Massage", "Detox Body Wrap", "Luxury Lounge Access"],
                img: "/package1.jpg",
              },
              {
                title: "Luxury Rejuvenation",
                price: "$299",
                features: ["Full Body Massage", "Hydrotherapy Bath", "Skin Rejuvenation", "Personal Wellness Consultation"],
                img: "/package2.jpg",
              },
              {
                title: "Ultimate Wellness",
                price: "$399",
                features: ["All Treatments Included", "VIP Lounge Access", "Private Spa Suite", "Personal Wellness Coach"],
                img: "/package3.jpg",
              },
            ].map((pkg, i) => (
              <motion.div
                key={pkg.title}
                className="relative bg-black/80 rounded-3xl overflow-hidden shadow-xl hover:scale-105 transition-transform"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${pkg.img})` }} />
                <div className="relative p-8 flex flex-col items-center text-center">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-2">{pkg.title}</h3>
                  <p className="text-xl font-semibold text-white mb-4">{pkg.price}</p>
                  <ul className="text-gray-300 mb-6 space-y-2">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="before:content-['✓'] before:text-yellow-500 before:mr-2">{feature}</li>
                    ))}
                  </ul>
                  <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full transition-all">Book Now</button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

     {/* === Benefits Section === */}
<section id="benefits" className="relative py-28 px-6 max-w-7xl mx-auto">
  {/* Background golden aura */}
  <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 via-black to-yellow-500/10 blur-2xl" />

  <motion.h2
    className="relative text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-500 text-center mb-16 drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInLeft}
  >
    Why Choose Gold Spa
  </motion.h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
    {[
      {
        icon: "💎",
        title: "Luxury Experience",
        desc: "Step into an oasis of elegance where golden tones, soft lighting, and soothing aromas create a sanctuary of calm. Every detail is designed to immerse you in sophistication and tranquility.",
      },
      {
        icon: "🌿",
        title: "Expert Therapists",
        desc: "Our world-class therapists blend years of expertise with compassionate care. Each treatment is tailored to your unique needs, ensuring a deeply restorative and personalized experience.",
      },
      {
        icon: "🕊️",
        title: "Holistic Wellness",
        desc: "We go beyond surface beauty by focusing on your inner balance. From calming therapies to rejuvenating rituals, we nurture both body and soul, leaving you glowing inside and out.",
      },
    ].map((item, i) => (
      <motion.div
        key={item.title}
        className="bg-black/60 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-yellow-500/20 hover:border-yellow-400/40 hover:shadow-yellow-400/20 transition-all group"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInRight}
      >
        {/* Icon */}
        <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
          {item.icon}
        </div>
        {/* Title */}
        <h3 className="text-2xl font-serif font-bold text-yellow-300 mb-4 group-hover:text-yellow-200 transition-colors">
          {item.title}
        </h3>
        {/* Description */}
        <p className="text-gray-300 leading-relaxed">
          {item.desc}
        </p>
      </motion.div>
    ))}
  </div>
</section>


    {/* === Rituals Section === */}
<section id="rituals" className="relative py-28 px-6 max-w-7xl mx-auto">
  {/* Background Aura */}
  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 via-black to-yellow-500/10 blur-2xl" />

  <motion.h2
    className="relative text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-500 text-center mb-16 drop-shadow-[0_0_25px_rgba(255,215,0,0.5)]"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={rotateIn}
  >
    Signature Spa Rituals
  </motion.h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
    {[
      {
        title: "Gold Touch Ritual",
        desc: "An indulgent full-body 24k gold treatment that nourishes your skin, restores youthful radiance, and envelops you in shimmering luxury.",
        img: "/ritual1.jpg",
      },
      {
        title: "Revitalizing Stone Therapy",
        desc: "Melt away tension with heated volcanic stones infused with essential oils. A deeply grounding ritual designed to balance energy and soothe muscles.",
        img: "/ritual2.jpg",
      },
      {
        title: "Detox Body Wrap",
        desc: "A mineral-rich, purifying body wrap that draws out toxins, boosts circulation, and leaves your skin feeling silky smooth and revitalized.",
        img: "/ritual3.jpg",
      },
    ].map((ritual, i) => (
      <motion.div
        key={ritual.title}
        className="relative rounded-3xl overflow-hidden shadow-2xl group hover:scale-105 hover:shadow-yellow-500/30 transition-all duration-500"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${ritual.img})` }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 p-8 flex flex-col h-full justify-end text-center">
          <h3 className="text-2xl font-serif font-bold text-yellow-300 mb-3 group-hover:text-yellow-200 transition-colors">
            {ritual.title}
          </h3>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            {ritual.desc}
          </p>
        </div>
      </motion.div>
    ))}
  </div>
</section>

{/* === Team Section === */}
<section id="team" className="py-24 px-6 max-w-7xl mx-auto">
  <motion.h2
    className="text-4xl font-bold text-yellow-500 text-center mb-12"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInRight}
  >
    Meet Our Experts
  </motion.h2>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
    {[
      { name: "Aisha", role: "Senior Therapist", tagline: "Over 10 years of holistic spa expertise", img: "/team1.jpg" },
      { name: "James", role: "Massage Specialist", tagline: "Healing touch through modern techniques", img: "/team2.jpg" },
      { name: "Lina", role: "Skin Care Expert", tagline: "Personalized treatments for radiant skin", img: "/team3.jpg" },
    ].map((member, i) => (
      <motion.div
        key={member.name}
        className="bg-black/70 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform text-center border border-yellow-500/30"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="relative w-40 h-40 mx-auto mb-6">
          <img
            src={member.img}
            alt={member.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-yellow-500/40 shadow-lg"
          />
        </div>
        <h3 className="text-2xl font-semibold text-yellow-400 mb-2">{member.name}</h3>
        <p className="text-gray-200 text-lg">{member.role}</p>
        <p className="text-gray-400 text-sm mt-2 italic">{member.tagline}</p>
      </motion.div>
    ))}
  </div>
</section>


{/* === Events & Retreats Section === */}
<section id="events" className="py-24 px-6 max-w-7xl mx-auto">
  <motion.h2
    className="text-4xl font-bold text-yellow-500 text-center mb-12"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={rotateIn}
  >
    Upcoming Events & Retreats
  </motion.h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
    {[
      {
        title: "Couples Wellness Retreat",
        date: "February 14, 2025",
        desc: "Celebrate love with a romantic day of couples massage, champagne, and gold-infused spa rituals.",
        img: "/event1.jpg",
      },
      {
        title: "Summer Detox Program",
        date: "June 1 – August 31, 2025",
        desc: "A seasonal detox journey with cleansing therapies, yoga, and nutrition workshops.",
        img: "/event2.jpg",
      },
      {
        title: "Mindful Yoga & Spa Day",
        date: "September 20, 2025",
        desc: "Recharge your mind and body with guided yoga, meditation, and rejuvenating spa treatments.",
        img: "/event3.jpg",
      },
    ].map((event, i) => (
      <motion.div
        key={event.title}
        className="bg-black/80 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-transform"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={i}
        variants={fadeInRight}
      >
        <img src={event.img} alt={event.title} className="w-full h-48 object-cover" />
        <div className="p-6">
          <h3 className="text-2xl font-semibold text-yellow-400 mb-2">{event.title}</h3>
          <p className="text-sm text-gray-400 mb-3">{event.date}</p>
          <p className="text-gray-300 mb-4">{event.desc}</p>
          <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded-full">
            Reserve Spot
          </button>
        </div>
      </motion.div>
    ))}
  </div>
</section>


     {/* === CTA Section === */}
<section className="relative py-24 px-6 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-400 text-black text-center overflow-hidden rounded-t-3xl">
  {/* Decorative golden glow overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/40"></div>

  {/* Floating sparkles */}
  <div className="absolute inset-0 pointer-events-none">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 rounded-full bg-white/70 shadow-[0_0_10px_rgba(255,215,0,0.9)]"
        initial={{ x: Math.random() * window.innerWidth, y: Math.random() * 500, opacity: 0 }}
        animate={{ y: [null, -100], opacity: [0, 1, 0] }}
        transition={{ duration: 6 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
      />
    ))}
  </div>

  <motion.h2
    className="relative text-4xl md:text-5xl font-bold mb-6 drop-shadow-[0_0_20px_rgba(255,215,0,0.6)]"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
  >
    Book Your Spa Experience Today
  </motion.h2>

  <motion.p
    className="relative mb-10 text-lg md:text-xl text-black/90 max-w-2xl mx-auto"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
  >
    Reclaim your energy, restore your glow, and indulge in the art of self-care with our tailored wellness journeys.
  </motion.p>

  <motion.a
    href="#packages"
    className="relative bg-black text-yellow-400 font-semibold px-10 py-4 rounded-full shadow-[0_0_20px_rgba(255,215,0,0.6)] border-2 border-yellow-400 hover:shadow-[0_0_35px_rgba(255,215,0,0.9)] hover:scale-105 transition-all"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInRight}
  >
    Explore Packages
  </motion.a>
</section>

        {/* === FAQ Section === */}
{/* === FAQ Section === */}
<section
  id="faq"
  className="relative py-24 px-6 max-w-5xl mx-auto"
>
  {/* Background glow */}
  <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/5 via-black/60 to-black/90 rounded-3xl blur-2xl -z-10"></div>

  <motion.h2
    className="text-4xl md:text-5xl font-bold text-yellow-500 text-center mb-14 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={fadeInUp}
  >
    Frequently Asked Questions
  </motion.h2>

  <div className="space-y-6">
    {[
      {
        q: "Do I need to book in advance?",
        a: "Yes, we recommend booking at least 24 hours ahead to secure your preferred time and treatment."
      },
      {
        q: "What should I wear to the spa?",
        a: "We provide robes, slippers, and everything you need. Comfortable clothing is recommended for arrival."
      },
      {
        q: "Are your treatments safe for sensitive skin?",
        a: "Absolutely. Our therapists customize treatments to your skin type and only use hypoallergenic, premium products."
      },
      {
        q: "Do you offer couples or group sessions?",
        a: "Yes, we have private suites and special packages for couples, groups, and retreats."
      }
    ].map((item, i) => (
      <motion.details
        key={item.q}
        className="group bg-black/70 border border-yellow-500/30 hover:border-yellow-400/70 rounded-2xl shadow-lg transition-all overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={i}
        variants={fadeInLeft}
      >
        <summary className="cursor-pointer list-none p-6 flex justify-between items-center text-lg font-semibold text-yellow-400">
          {item.q}
          <span className="ml-2 transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="px-6 pb-6 text-gray-300 border-t border-yellow-500/20">
          {item.a}
        </div>
      </motion.details>
    ))}
  </div>
</section>

      </div>
    </div>
  );
}
