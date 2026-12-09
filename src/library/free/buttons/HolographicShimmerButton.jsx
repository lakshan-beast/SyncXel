/**
 * @component HolographicShimmerButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Iridescent holographic light-sweep button with pastel-neon gradient typography and crisp glass border.
 */

import React from "react";
import { motion } from "framer-motion";
import { HiOutlineSparkles } from "react-icons/hi2";

export default function HolographicShimmerButton({
  text = "Mint Hologram",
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
      transition={{ type: "spring", stiffness: 420, damping: 20 }}
      className={`
        group relative overflow-hidden inline-flex items-center justify-center gap-2 px-7 py-3.5
        bg-zinc-950 border border-pink-500/45 hover:border-pink-400
        rounded-2xl shadow-[0_0_20px_rgba(236,72,153,0.2)]
        hover:shadow-[0_0_32px_rgba(236,72,153,0.45)]
        cursor-pointer select-none transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Holographic prism sweep */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-400/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none"
      />

      <HiOutlineSparkles className="relative z-10 w-4 h-4 text-pink-400 group-hover:rotate-12 transition-transform duration-300" />
      <span className="relative z-10 font-bold text-xs tracking-wider uppercase bg-gradient-to-r from-pink-300 via-fuchsia-200 to-cyan-300 bg-clip-text text-transparent">
        {text}
      </span>
    </motion.button>
  );
}
