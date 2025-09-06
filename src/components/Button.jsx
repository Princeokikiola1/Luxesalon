// src/components/Button.jsx
import { motion } from "framer-motion";

export function Button({ children, className = "", variant = "default", ...props }) {
  const baseStyles =
    "px-6 py-3 font-semibold rounded-full transition-all duration-300";
  const variants = {
    default: "bg-gradient-to-r from-yellow-500 to-yellow-700 text-black shadow-lg hover:scale-105",
    outline: "border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
