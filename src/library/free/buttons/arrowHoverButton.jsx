/**
 * @component ArrowHoverButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Sleek editorial button with dual-arrow swap animation and warm amber border accents.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function ArrowHoverButton({
  text = "Explore Articles",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      className={`
        group relative inline-flex items-center justify-center gap-3 px-7 py-3.5
        bg-gradient-to-r from-zinc-900 via-stone-900 to-zinc-950
        border border-amber-500/35 hover:border-amber-400/80
        text-amber-100 font-semibold text-xs tracking-wide rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]
        cursor-pointer select-none transition-colors duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      <span className="group-hover:text-amber-300 transition-colors duration-200">
        {text}
      </span>

      {/* Masked dual-arrow slide container */}
      <span className="relative w-4 h-4 overflow-hidden flex items-center justify-center text-amber-400">
        <FiArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-5" />
        <FiArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 ease-out group-hover:translate-x-0" />
      </span>
    </motion.button>
  );
}
