// import { motion } from "framer-motion";
// import { FiZap } from "react-icons/fi";

// export default function MagneticButton({
//   text = "Initialize Core Drive",
//   onClick
// }) {
//   return (
//     <motion.button
//       whileHover={{ scale: 1.08, y: -2, boxShadow: "0 0 35px rgba(249, 115, 22, 0.5)" }}
//       whileTap={{ scale: 0.94 }}
//       transition={{ type: "spring", stiffness: 350, damping: 15 }}
//       onClick={onClick}
//       className="relative px-7 py-3.5 bg-gradient-to-r from-orange-950 via-rose-950 to-amber-950 border-2 border-orange-500/60 text-orange-200 font-baloo text-xs font-bold rounded-2xl shadow-[0_10px_25px_rgba(249,115,22,0.25)] cursor-pointer select-none flex items-center gap-2.5 group"
//     >
//       <FiZap className="w-4 h-4 text-orange-400 group-hover:scale-125 transition-transform" />

//       <span className="tracking-widest group-hover:text-white transition-colors">
//         [ {text} ]
//       </span>
//     </motion.button>
//   );
// }

/**
 * @component MagneticButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description True cursor-tracking magnetic button powered by Framer Motion spring physics and zero React re-renders.
 */

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FiZap } from "react-icons/fi";

export default function MagneticButton({
  text = "Initialize Core Drive",
  onClick,
  disabled = false,
  strength = 0.35, // Magnetic pull intensity (0.1 to 0.6)
  className = "",
}) {
  const buttonRef = useRef(null);

  // Motion values track pointer offset without triggering React re-renders
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Smooth spring physics for natural snap-back
  const springConfig = { stiffness: 250, damping: 18, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const handleMouseMove = (e) => {
    if (disabled || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    rawX.set((e.clientX - centerX) * strength);
    rawY.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      whileTap={disabled ? {} : { scale: 0.94 }}
      className={`
        group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5
        bg-gradient-to-r from-orange-950 via-rose-950 to-amber-950
        border border-orange-500/50 hover:border-orange-400
        text-orange-200 hover:text-white font-bold text-xs tracking-wider uppercase rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(249,115,22,0.3)]
        hover:shadow-[0_15px_35px_-5px_rgba(249,115,22,0.55)]
        cursor-pointer select-none transition-colors duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      <FiZap className="w-4 h-4 text-orange-400 group-hover:scale-125 transition-transform duration-200" />
      <span>{text}</span>
    </motion.button>
  );
}
