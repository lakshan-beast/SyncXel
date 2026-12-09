
/**
 * @component GradientFillButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Radiant solar sunset gradient action button with launch rocket micro-interaction.
 */

import React from "react";
import { motion } from "framer-motion";
import { PiRocketLaunchBold } from "react-icons/pi";

export default function GradientFillButton({
  text = "Deploy Production",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? {} : { scale: 1.03, y: -1 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 420, damping: 18 }}
      className={`
        group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-gradient-to-r from-rose-600 via-pink-600 to-amber-500
        text-white font-bold text-xs tracking-wide rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(244,63,94,0.4)]
        hover:shadow-[0_15px_35px_-5px_rgba(244,63,94,0.65)]
        overflow-hidden cursor-pointer select-none transition-shadow duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      <span className="absolute inset-x-0 top-0 h-px bg-white/40 pointer-events-none" />
      <PiRocketLaunchBold className="w-4 h-4 text-amber-200 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      <span>{text}</span>
    </motion.button>
  );
}