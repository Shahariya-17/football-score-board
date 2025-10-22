import React from "react";
import { motion } from "framer-motion";

const Button = ({ label, onClick, color, icon }) => {
  const isLightColor = color?.includes("yellow") || color?.includes("amber") || color?.includes("lime");

  return (
    <motion.button
      whileHover={{
        scale: 1.1,
        rotate: 1,
        boxShadow: "0 0 15px rgba(0,0,0,0.2)",
      }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${color} ${
        isLightColor ? "text-gray-900" : "text-white"
      } shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-400`}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {label}
    </motion.button>
  );
};

export default Button;
