import React from "react";
import { motion } from "framer-motion";

const Button = ({ label, onClick, color, icon }) => {
  const isLightColor =
    color?.includes("yellow") ||
    color?.includes("amber") ||
    color?.includes("lime") ||
    color?.includes("orange");

  return (
    <motion.button
      whileHover={{
        scale: 1.08,
        rotate: 1,
        boxShadow: "0 0 12px rgba(0,0,0,0.25)",
      }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm md:text-base font-semibold transition-all duration-200 ${color} ${
        isLightColor ? "text-gray-900" : "text-white"
      } shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-400`}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </motion.button>
  );
};

export default Button;
