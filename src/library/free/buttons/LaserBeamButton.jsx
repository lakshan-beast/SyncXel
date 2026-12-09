
/**
 * @component LaserBeamButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description High-voltage cyberpunk button with a continuous conic-gradient laser beam tracing its border.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiZap } from "react-icons/fi";

export default function LaserBeamButton({
  text = "Override Security",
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
      className={`
        group relative p-[1.5px] rounded-2xl overflow-hidden inline-flex items-center justify-center
        shadow-[0_10px_25px_-5px_rgba(239,68,68,0.25)]
        hover:shadow-[0_15px_35px_-5px_rgba(239,68,68,0.5)]
        cursor-pointer select-none transition-shadow duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Spinning conic-gradient laser beam */}
      <motion.span
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        className="absolute inset-[-150%] bg-[conic-gradient(from_0deg_at_50%_50%,transparent_0deg,transparent_220deg,#f43f5e_320deg,#fb7185_360deg)] pointer-events-none"
      />

      {/* Inner obsidian core */}
      <span className="relative z-10 flex items-center justify-center gap-2.5 px-7 py-3 bg-[#090305] group-hover:bg-[#110508] text-rose-400 group-hover:text-rose-200 font-bold text-xs tracking-widest uppercase rounded-[14.5px] transition-colors duration-200 w-full h-full shadow-[inset_0_0_16px_rgba(244,63,94,0.18)]">
        <FiZap className="w-4 h-4 text-rose-500 group-hover:scale-125 transition-transform duration-200" />
        <span>{text}</span>
      </span>
    </motion.button>
  );
}
