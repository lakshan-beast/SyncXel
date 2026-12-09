/**
 * @component AuroraGlassButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Vibrant multi-color aurora gradient button with 3D glass top rim and liquid light sweep.
 */

import React from "react";
import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi2";

export default function AuroraGlassButton({
  text = "Launch AI Studio",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 450, damping: 20 }}
      className={`
        group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-gradient-to-r from-violet-600 via-fuchsia-600 to-amber-500
        text-white font-bold text-xs tracking-wide rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(219,39,119,0.45)]
        hover:shadow-[0_15px_35px_-5px_rgba(219,39,119,0.65)]
        border border-white/25 backdrop-blur-xl
        overflow-hidden cursor-pointer select-none transition-shadow duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Top 3D glass edge highlight */}
      <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none" />

      {/* Liquid light sweep */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
      />

      <HiOutlineSparkles className="relative z-10 w-4 h-4 text-amber-200 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
      <span className="relative z-10 drop-shadow-sm">{text}</span>
    </motion.button>
  );
}
