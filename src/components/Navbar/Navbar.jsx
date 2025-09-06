import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, Scissors, Sparkles, Bath, Hand } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false); // desktop dropdown
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false); // mobile dropdown
  const { scrollYProgress } = useScroll();
  const navigate = useNavigate();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "#about" },
    { name: "Services", path: "#services", dropdown: true },
    { name: "Gallery", path: "#gallery" },
    { name: "Testimonials", path: "#testimonials" },
    { name: "Contact", path: "#contact" },
  ];

  const services = [
    {
      icon: <Scissors size={24} />,
      name: "Hair Styling",
      desc: "Precision cuts, nano-tech treatments & future-ready styles.",
      path: "/hair-styling",
    },
    {
      icon: <Bath size={24} />,
      name: "Spa & Wellness",
      desc: "Immersive therapies & gold-infused rejuvenation pods.",
      path: "/spa-wellness",
    },
    {
      icon: <Sparkles size={24} />,
      name: "Makeup & Beauty",
      desc: "Holographic artistry crafted for every occasion.",
      path: "/makeup-beauty",
    },
    {
      icon: <Hand size={24} />,
      name: "Nail Care",
      desc: "Next-gen manicure & diamond-shine pedicure experiences.",
      path: "/nail-care",
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`fixed w-full top-0 z-[100] transition-all duration-500 rounded-b-xl overflow-visible ${
          scrolled
            ? "bg-black/90 backdrop-blur-md shadow-[0_0_60px_rgba(212,175,55,0.7)] border-b border-yellow-400/25"
            : "bg-black/80 backdrop-blur-sm border-b border-yellow-400/10"
        }`}
      >
        <div className="relative flex items-center justify-between px-6 md:px-12 h-24 z-10 overflow-visible">
          {/* Logo */}
          <h1 className="font-serif text-3xl md:text-4xl text-yellow-400 tracking-wide cursor-pointer select-none">
            <Link to="/">Luxe<span className="text-white">Salon</span></Link>
          </h1>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-10 text-lg font-medium relative">
            {links.map((item, i) => (
              <div key={i} className="relative">
                <span
                  className="text-white hover:text-yellow-400 transition select-none cursor-pointer"
                  onMouseEnter={() => item.dropdown && setServicesOpen(true)}
                  onMouseLeave={() => item.dropdown && setServicesOpen(false)}
                >
                  {item.path.startsWith("/") && !item.dropdown ? (
                    <Link to={item.path}>{item.name}</Link>
                  ) : (
                    item.name
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-[#d4af37] text-black font-semibold rounded-full shadow-[0_0_30px_rgba(212,175,55,0.8)] transition select-none"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-yellow-400"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Desktop Services Dropdown (moved outside flex container) */}
        <AnimatePresence>
          {servicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-6 md:left-12 mt-2 bg-black/90 backdrop-blur-md rounded-2xl shadow-lg p-6 w-96 flex flex-col gap-4 border border-yellow-400/30 z-[1000]"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-yellow-400/20 cursor-pointer transition"
                  onClick={() => navigate(s.path)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-yellow-400 mt-1">{s.icon}</div>
                  <div className="flex flex-col">
                    <span className="text-white font-semibold">{s.name}</span>
                    <span className="text-gray-300 text-sm">{s.desc}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, staggerChildren: 0.05 }}
              className="md:hidden bg-black/95 backdrop-blur-md text-white flex flex-col px-6 py-6 space-y-4 border-t border-yellow-400/25 rounded-b-xl"
            >
              {links.map((item, i) => (
                <div key={i} className="flex flex-col">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 * i }}
                    whileHover={{
                      color: "#d4af37",
                      x: 5,
                      textShadow: "0 0 12px #d4af37, 0 0 20px #fff",
                    }}
                    onClick={() =>
                      item.dropdown
                        ? setMobileServicesOpen(!mobileServicesOpen)
                        : setOpen(false)
                    }
                  >
                    {item.path.startsWith("/") && !item.dropdown ? (
                      <Link to={item.path}>{item.name}</Link>
                    ) : (
                      <span className="cursor-pointer">{item.name}</span>
                    )}
                  </motion.div>

                  {/* Mobile Services Submenu */}
                  {item.dropdown && mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="flex flex-col ml-4 mt-2 gap-2"
                    >
                      {services.map((s, j) => (
                        <span
                          key={j}
                          className="flex items-center gap-2 p-2 rounded hover:bg-yellow-400/20 cursor-pointer text-white"
                          onClick={() => {
                            navigate(s.path);
                            setOpen(false);
                            setMobileServicesOpen(false);
                          }}
                        >
                          <div className="text-yellow-400">{s.icon}</div>
                          {s.name}
                        </span>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
              <a
                href="#contact"
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-[#d4af37] text-black font-semibold rounded-full shadow-lg text-center transition select-none"
              >
                Book Now
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Line */}
        <motion.div
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-yellow-400 to-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.9)] origin-left rounded"
          style={{ scaleX: scrollYProgress }}
          initial={{ scaleX: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </motion.nav>
    </>
  );
}
