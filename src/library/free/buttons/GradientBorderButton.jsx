
/**
 * @component GradientBorderButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Multi-color aurora gradient border button with deep obsidian core and subtle inner glow.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiKey } from "react-icons/fi";

export default function GradientBorderButton({
  text = "Secure System Access",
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
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`
        group relative p-[1.5px] rounded-2xl inline-flex items-center justify-center
        bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500
        shadow-[0_10px_25px_-5px_rgba(16,185,129,0.25)]
        hover:shadow-[0_12px_32px_-5px_rgba(16,185,129,0.45)]
        cursor-pointer select-none transition-shadow duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      <span className="flex items-center justify-center gap-2.5 px-7 py-3 bg-[#090d16] group-hover:bg-[#0d1320] text-emerald-300 group-hover:text-white font-bold text-xs tracking-wider rounded-[14.5px] transition-colors duration-200 w-full h-full">
        <FiKey className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform duration-300" />
        <span>{text}</span>
      </span>
    </motion.button>
  );
}
