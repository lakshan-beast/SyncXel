/**
 * @component TerminalButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion
 * @description Developer CLI command button with interactive prompt chevron and blinking block cursor.
 */

import React from "react";
import { motion } from "framer-motion";

export default function TerminalButton({
  command = "npm run deploy",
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
        group relative inline-flex items-center gap-2.5 px-5 py-3
        bg-[#0b0f17] hover:bg-[#0f1622]
        border border-emerald-500/35 hover:border-emerald-400/75
        text-emerald-400 font-mono text-xs font-semibold rounded-xl
        shadow-[0_10px_25px_-5px_rgba(0,0,0,0.5)]
        hover:shadow-[0_10px_25px_-5px_rgba(16,185,129,0.25)]
        cursor-pointer select-none transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Top window bar accent */}
      <span className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent pointer-events-none" />

      <span className="text-emerald-600 group-hover:text-emerald-400 font-bold transition-colors">
        ❯
      </span>
      <span className="tracking-wide group-hover:text-emerald-200 transition-colors">
        {command}
      </span>

      {/* Blinking terminal block cursor */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 0.9, ease: "steps(1)" }}
        className="w-2 h-3.5 bg-emerald-400 rounded-[1px] shadow-[0_0_8px_#34d399]"
      />
    </motion.button>
  );
}
