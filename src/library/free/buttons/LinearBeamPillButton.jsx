/**
 * @component LinearBeamPillButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Clean modern SaaS pill CTA inspired by Linear/Vercel with subtle border shimmer and crisp contrast.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiChevronRight } from "react-icons/fi";

export default function LinearBeamPillButton({
  text = "Start Building Free",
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
        group relative inline-flex items-center justify-center gap-2 px-6 py-3
        bg-white text-zinc-950 hover:bg-zinc-100
        font-semibold text-xs tracking-wide rounded-full
        border border-zinc-200
        shadow-[0_2px_10px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.04)]
        hover:shadow-[0_6px_20px_rgba(0,0,0,0.14)]
        overflow-hidden cursor-pointer select-none transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Subtle diagonal glass sheen */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-black/[0.06] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"
      />

      <span className="relative z-10">{text}</span>
      <FiChevronRight className="relative z-10 w-4 h-4 text-zinc-500 group-hover:text-zinc-950 group-hover:translate-x-0.5 transition-all duration-200" />
    </motion.button>
  );
}
