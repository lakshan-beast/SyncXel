

/**
 * @component GlitchButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Cyberpunk glitch button with dual RGB chromatic aberration layers and horizontal jitter on hover.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiCpu } from "react-icons/fi";

export default function GlitchButton({
  text = "SYS_GLITCH()",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? {} : { scale: 1.03, skewX: [-4, 4, -2, 0] }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className={`
        group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-zinc-950 border border-rose-500/50 hover:border-cyan-400/80
        text-zinc-100 font-mono text-xs font-bold tracking-widest uppercase rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(244,63,94,0.25)]
        hover:shadow-[0_12px_30px_-5px_rgba(34,211,238,0.35)]
        overflow-hidden cursor-pointer select-none transition-colors duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {/* Cyan chromatic offset ghost */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center gap-2.5 text-cyan-400 opacity-0 group-hover:opacity-80 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-100 pointer-events-none"
      >
        <FiCpu className="w-4 h-4" />
        <span>{text}</span>
      </span>

      {/* Rose chromatic offset ghost */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center gap-2.5 text-rose-500 opacity-0 group-hover:opacity-80 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-all duration-100 pointer-events-none"
      >
        <FiCpu className="w-4 h-4" />
        <span>{text}</span>
      </span>

      {/* Main crisp foreground layer */}
      <span className="relative z-10 flex items-center gap-2.5">
        <FiCpu className="w-4 h-4 text-rose-400 group-hover:text-cyan-300 transition-colors" />
        <span>{text}</span>
      </span>
    </motion.button>
  );
}