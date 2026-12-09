// import { motion } from "framer-motion";
// import { useState } from "react";

// // 19. Bio-Scan Pulse Button
// export default function BioScanButton({text = ""}) {
//   const [scanning, setScanning] = useState(false);

//   return (
//     <motion.button
//       onHoverStart={() => setScanning(true)}
//       onHoverEnd={() => setScanning(false)}
//       whileTap={{ scale: 0.95 }}
//       className="relative px-8 py-3 bg-slate-900 border border-emerald-500/40 text-emerald-400 font-baloo text-xs rounded-xl overflow-hidden cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.15)]"
//     >
//       <span className="relative z-10 flex items-center gap-4">
//         <span className={`w-3 h-3 rounded-full ${scanning ? "bg-emerald-400 animate-ping" : "bg-emerald-600"}`} />
//         BIO ACCESS
//       </span>
//       {scanning && (
//         <motion.div
//           className="absolute bottom-0 left-0 h-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399]"
//           initial={{ width: "0%" }}
//           animate={{ width: "100%" }}
//           transition={{ duration: 0.8, repeat: Infinity }}
//         />
//       )}
//     </motion.button>
//   );
// }

// import { motion } from "framer-motion";
// import { useState } from "react";

// export default function BioScanButton({
//   text = "BIO ACCESS",
//   onClick
// }) {
//   const [scanning, setScanning] = useState(false);

//   return (
//     <motion.button
//       onHoverStart={() => setScanning(true)}
//       onHoverEnd={() => setScanning(false)}
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       className="relative px-10 py-4 bg-slate-900 border-3 border-emerald-400 text-emerald-400 font-baloo text-xs rounded-xl overflow-hidden cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.5)] select-none"
//     >
//       <span className="relative z-10 flex items-center gap-3">
//         <span className={`w-2.5 h-2.5 rounded-full transition-all ${scanning ? "bg-emerald-400 animate-ping" : "bg-emerald-600"}`} />
//         {text}
//       </span>

//       {/* Scanning Laser Beam Effect */}
//       {scanning && (
//         <motion.div
//           className="absolute bottom-0 left-0 h-0.5 bg-emerald-400 shadow-[0_0_10px_#34d399]"
//           initial={{ width: "0%" }}
//           animate={{ width: "100%" }}
//           transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
//         />
//       )}
//     </motion.button>
//   );
// }

/**
 * @component BioScanButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Biometric verification button with a vertical laser scan sweep and pulsing status indicator on hover.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoFingerPrintSharp } from "react-icons/io5";

export default function BioScanButton({
  text = "Bio Access",
  onClick,
  disabled = false,
  className = "",
}) {
  const [scanning, setScanning] = useState(false);

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onHoverStart={() => !disabled && setScanning(true)}
      onHoverEnd={() => setScanning(false)}
      whileTap={disabled ? {} : { scale: 0.96 }}
      className={`
        group relative overflow-hidden inline-flex items-center justify-center gap-3 px-7 py-3.5
        bg-slate-950 border border-emerald-500/40 hover:border-emerald-400
        text-emerald-300 font-bold text-xs tracking-widest uppercase rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(16,185,129,0.2)]
        hover:shadow-[0_12px_30px_-5px_rgba(16,185,129,0.4)]
        cursor-pointer select-none transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      {/* Active biometric vertical scanner line */}
      <AnimatePresence>
        {scanning && (
          <motion.span
            aria-hidden="true"
            initial={{ top: "0%", opacity: 0 }}
            animate={{ top: ["0%", "100%", "0%"], opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-[2px] bg-emerald-400 shadow-[0_0_12px_#34d399] pointer-events-none"
          />
        )}
      </AnimatePresence>

      <IoFingerPrintSharp
        className={`relative z-10 w-4 h-4 transition-colors duration-300 ${
          scanning ? "text-emerald-300 animate-pulse" : "text-emerald-500"
        }`}
      />
      <span className="relative z-10">{scanning ? "Scanning..." : text}</span>
    </motion.button>
  );
}
