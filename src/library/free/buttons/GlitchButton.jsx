// import { motion } from "framer-motion";

// export default function GlitchButton() {
//   return (
//     <motion.button
//       whileHover={{ skewX: [-5, 5, -2, 0], scale: 1.03 }}
//       whileTap={{ scale: 0.95 }}
//       className="relative px-5 py-2.5 bg-slate-900 border border-rose-500/40 text-rose-400 hover:text-cyan-400 font-baloo text-xs font-bold rounded-xl shadow-[0_0_15px_rgba(244,63,94,0.2)] cursor-pointer"
//     >
//       SYS_GLITCH()
//     </motion.button>
//   );
// }

// import { motion } from "framer-motion";
// import { FiCpu } from "react-icons/fi";

// export default function GlitchButton({ 
//   text = "SYS_GLITCH()", 
//   onClick 
// }) {
//   return (
//     <motion.button
//       whileHover={{ skewX: [-6, 6, -3, 0], scale: 1.05, boxShadow: "0 0 30px rgba(244, 63, 94, 0.4)" }}
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       className="relative px-8 py-3.5 bg-gradient-to-r from-zinc-950 via-purple-950 to-zinc-950 border-2 border-rose-500/50 hover:border-cyan-400/80 text-rose-400 hover:text-cyan-300 font-mono text-xs font-bold rounded-2xl shadow-[0_10px_25px_rgba(244,63,94,0.25)] cursor-pointer select-none flex items-center gap-2.5 transition-colors group"
//     >
//       <FiCpu className="w-4 h-4 text-rose-500 group-hover:text-cyan-400 transition-colors animate-pulse" />
//       <span className="tracking-widest">{text}</span>
//     </motion.button>
//   );
// }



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