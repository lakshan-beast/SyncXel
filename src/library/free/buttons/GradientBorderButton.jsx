// export default function GradientBorderButton() {
//   return (
//     <div className="p-0.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 inline-block">
//       <button className="px-5 py-2 bg-slate-950 text-white text-xs font-semibold rounded-[10px] hover:bg-slate-900 transition-all">
//         Secure Access
//       </button>
//     </div>
//   );
// }

// import { motion } from "framer-motion";
// import { FiKey } from "react-icons/fi";

// export default function GradientBorderButton({
//   text = "Secure System Access",
//   onClick
// }) {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(16, 185, 129, 0.35)" }}
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       className="p-[2px] rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-500 to-indigo-500 inline-block cursor-pointer select-none shadow-[0_10px_25px_rgba(0,0,0,0.4)] group"
//     >
//       <button className="px-8 py-3.5 bg-[#0a0f1d] text-emerald-300 group-hover:text-white font-baloo text-xs font-bold rounded-[14px] transition-colors w-full h-full cursor-pointer flex items-center gap-2.5">
//         <FiKey className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
//         <span className="tracking-widest">{text}</span>
//       </button>
//     </motion.div>
//   );
// }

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
