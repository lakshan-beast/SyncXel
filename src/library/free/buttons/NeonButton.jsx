// export default function NeonButton() {
//   return (
//     <button className="px-6 py-2.5 rounded-xl bg-cyan-500 text-black font-bold shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.8)] transition-all duration-300">
//       Click Me
//     </button>
//   );
// }

// import { motion } from "framer-motion";
// import { FiActivity } from "react-icons/fi";

// export default function NeonButton({
//   text = "Activate Neon Matrix",
//   onClick
// }) {
//   return (
//     <motion.button
//       whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(217, 70, 239, 0.5)" }}
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       className="px-8 py-3.5 bg-gradient-to-r from-purple-950 via-zinc-950 to-fuchsia-950 border-2 border-fuchsia-500/50 hover:border-fuchsia-400 text-fuchsia-300 hover:text-white font-baloo text-xs font-bold rounded-2xl shadow-[0_10px_25px_rgba(217,70,239,0.25)] cursor-pointer select-none flex items-center gap-2.5 transition-all group"
//     >
//       <FiActivity className="w-4 h-4 text-fuchsia-400 group-hover:scale-110 transition-transform" />
//       <span className="tracking-widest">{text}</span>
//     </motion.button>
//   );
// }

/**
 * @component NeonButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Electric fuchsia-violet neon glow button with ambient radial back-glow on hover.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiActivity } from "react-icons/fi";

export default function NeonButton({
  text = "Activate Neon Matrix",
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
        group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-gradient-to-r from-purple-950 via-zinc-950 to-fuchsia-950
        border border-fuchsia-500/50 hover:border-fuchsia-400
        text-fuchsia-200 hover:text-white font-bold text-xs tracking-widest uppercase rounded-2xl
        shadow-[0_0_20px_rgba(217,70,239,0.25)] hover:shadow-[0_0_35px_rgba(217,70,239,0.55)]
        cursor-pointer select-none transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Inner neon top rim */}
      <span className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/70 to-transparent pointer-events-none" />

      <FiActivity className="w-4 h-4 text-fuchsia-400 group-hover:scale-110 group-hover:text-fuchsia-300 transition-transform" />
      <span>{text}</span>
    </motion.button>
  );
}
