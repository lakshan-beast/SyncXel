
/**
 * @component BtnPrimary
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description High-conversion SaaS primary CTA button with top glass highlight, shimmer sweep, and spring physics.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

export default function BtnPrimary({
  text = "Launch Dashboard",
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
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 450, damping: 20 }}
      className={`
        group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400
        text-slate-950 font-extrabold text-xs tracking-wide rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(20,184,166,0.45)]
        hover:shadow-[0_15px_35px_-5px_rgba(20,184,166,0.65)]
        overflow-hidden cursor-pointer select-none transition-shadow duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Top specular highlight */}
      <span className="absolute inset-x-0 top-0 h-px bg-white/70 pointer-events-none" />

      {/* Hover light sweep */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
      />

      <span className="relative z-10">{text}</span>
      <FiArrowRight className="relative z-10 w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
    </motion.button>
  );
}
