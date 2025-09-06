import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white py-16 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -top-20 left-1/2 w-[500px] h-[500px] rounded-full bg-yellow-400/10 blur-3xl -translate-x-1/2 animate-pulseGlow"></div>
      <div className="absolute -bottom-20 right-1/3 w-[400px] h-[400px] rounded-full bg-white/5 blur-2xl animate-pulseGlow"></div>

      <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-4 gap-12 text-center md:text-left">
        {/* Logo & About */}
        <div>
          <h3 className="font-serif text-2xl mb-3 text-yellow-400 drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]">
            LuxeSalon
          </h3>
          <p className="text-gray-400">
            Redefining beauty & elegance with a futuristic touch.
          </p>
        </div>

        {/* Opening Hours */}
        <div>
          <h4 className="font-semibold mb-3 text-yellow-400">Opening Hours</h4>
          <p>Mon - Sat: 9am - 8pm</p>
          <p>Sun: 11am - 6pm</p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-3 text-yellow-400">Contact</h4>
          <p>Email: info@luxesalon.com</p>
          <p>Phone: +234 800 123 4567</p>
        </div>

        {/* Socials */}
        <div>
          <h4 className="font-semibold mb-3 text-yellow-400">Follow Us</h4>
          <div className="flex justify-center md:justify-start gap-4 mt-2">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, idx) => (
              <div
                key={idx}
                className="w-10 h-10 flex items-center justify-center bg-black/70 border border-yellow-400/50 rounded-full hover:bg-yellow-400 hover:text-black transition shadow-[0_0_15px_rgba(255,215,0,0.5)] cursor-pointer"
              >
                <Icon />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-12 border-t border-yellow-400/20 pt-6">
        © {new Date().getFullYear()} LuxeSalon. All rights reserved.
      </div>

      <style>{`
        .animate-pulseGlow {
          animation: pulseGlow 6s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.6; }
        }
      `}</style>
    </footer>
  );
}
