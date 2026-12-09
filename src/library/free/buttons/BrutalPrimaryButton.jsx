/**
 * @component BrutalPrimaryButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description High-contrast neo-brutalist CTA button with tactile press physics and hard offset shadow.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

export default function BrutalPrimaryButton({
  text = "Get Started",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      // Tactile offset shift matching the 4px hard shadow
      whileHover={
        disabled ? {} : { x: -2, y: -2, boxShadow: "6px 6px 0px 0px #020617" }
      }
      whileTap={
        disabled ? {} : { x: 3, y: 3, boxShadow: "1px 1px 0px 0px #020617" }
      }
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      className={`
        group inline-flex items-center justify-center gap-2 px-7 py-3
        bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs uppercase tracking-wider
        border-2 border-slate-950 rounded-xl shadow-[4px_4px_0px_0px_#020617]
        cursor-pointer select-none transition-colors
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      <span>{text}</span>
      <FiArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </motion.button>
  );
}
