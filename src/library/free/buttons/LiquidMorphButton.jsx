// import { motion } from "framer-motion";
// import { FiDroplet } from "react-icons/fi";

// export default function LiquidMorphButton({
//   text = "Activate Fluid Flow",
//   onClick
// }) {
//   return (
//     <motion.button
//       whileHover="hover"
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       className="relative overflow-hidden px-8 py-3.5 bg-[#08120d] border-2 border-emerald-500/50 text-emerald-300 font-baloo text-xs font-bold rounded-2xl cursor-pointer group select-none shadow-[0_10px_25px_rgba(16,185,129,0.2)]"
//     >
//       <span className="relative z-10 flex items-center gap-2.5 group-hover:text-slate-950 transition-colors duration-300">
//         <FiDroplet className="w-4 h-4 text-emerald-400 group-hover:text-slate-950 transition-colors duration-300" />
//         {text}
//       </span>

//       {/* Rising Liquid Fill Overlay */}
//       <motion.span
//         variants={{
//           hover: { y: "0%" }
//         }}
//         initial={{ y: "100%" }}
//         transition={{ duration: 0.35, ease: "easeInOut" }}
//         className="absolute inset-0 bg-emerald-400 z-0 pointer-events-none"
//       />
//     </motion.button>
//   );
// }

/**
 * @component LiquidMorphButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Sleek interactive button with a curved bottom-to-top liquid fill transition and contrast text inversion.
 */

import React from "react";
import { motion } from "framer-motion";
import { FiDroplet } from "react-icons/fi";

export default function LiquidMorphButton({
  text = "Activate Fluid Flow",
  onClick,
  disabled = false,
  className = "",
}) {
  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      initial="rest"
      whileHover={disabled ? "rest" : "hover"}
      whileTap={disabled ? "rest" : { scale: 0.96 }}
      className={`
        group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-[#07120e] border border-emerald-500/50 hover:border-emerald-400
        text-emerald-300 font-bold text-xs tracking-wider uppercase rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(16,185,129,0.2)]
        cursor-pointer select-none transition-colors duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Foreground label & icon */}
      <span className="relative z-10 flex items-center gap-2.5 group-hover:text-slate-950 transition-colors duration-300">
        <FiDroplet className="w-4 h-4 text-emerald-400 group-hover:text-slate-950 transition-colors duration-300" />
        <span>{text}</span>
      </span>

      {/* Rising liquid dome fill */}
      <motion.span
        variants={{
          rest: { y: "105%", borderRadius: "50% 50% 0 0" },
          hover: { y: "0%", borderRadius: "0% 0% 0 0" },
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-emerald-400 to-teal-300 z-0 pointer-events-none"
      />
    </motion.button>
  );
}
