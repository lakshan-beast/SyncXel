// import { motion } from "framer-motion";

// export default function GeometricSquareLoader() {
//   return (
//     <div className="w-28 h-28 mx-auto bg-white/60 border border-slate-200 rounded-3xl shadow-sm flex items-center justify-center relative select-none">
//       <div className="relative w-12 h-12 flex items-center justify-center">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
//           className="absolute inset-0 border-3 border-cyan-500/30 rounded-xl"
//         />
//         <motion.div
//           animate={{ rotate: -360 }}
//           transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
//           className="absolute inset-2 border-3 border-indigo-500/40 rounded-lg"
//         />
//         <div className="w-2 h-2 bg-cyan-400 rounded-sm shadow-[0_0_10px_#22d3ee]" />
//       </div>
//     </div>
//   );
// }

// import React from "react";
// import { motion } from "framer-motion";

// export default function GeometricSquareLoader({ label }) {
//   return (
//     <div className="flex flex-col items-center justify-center gap-3.5 select-none">
//       <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B0E]/90 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
//         {/* Top 1px Specular Emerald Highlight */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
//         />

//         {/* Ambient Inner Glow */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute h-14 w-14 rounded-full bg-emerald-500/15 blur-xl"
//         />

//         {/* Rotating Geometric Squares */}
//         <div className="relative flex h-11 w-11 items-center justify-center">
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
//             className="absolute inset-0 rounded-xl border-2 border-emerald-500/30"
//           />

//           <motion.div
//             animate={{ rotate: -360 }}
//             transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
//             className="absolute inset-2 rounded-lg border-2 border-emerald-400/60"
//           />

//           <motion.div
//             animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.75, 1, 0.75] }}
//             transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
//             className="h-2.5 w-2.5 rounded-[3px] bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.95)]"
//           />
//         </div>
//       </div>

//       {label && (
//         <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500">
//           {label}
//         </span>
//       )}
//     </div>
//   );
// }

// export function FullScreenLoader() {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050507]/95 backdrop-blur-md">
//       <GeometricSquareLoader label="Syncxel Studio" />
//     </div>
//   );
// }

import React from "react";
import { motion } from "framer-motion";

export default function GeometricSquareLoader({ label }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3.5 select-none">
      <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-[#1A1A1A]/15 bg-[#F3F1ED] shadow-[0_12px_32px_-10px_rgba(26,26,26,0.14)]">
        {/* Top 2px Tangerine Architectural Accent Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-0 h-[2px] bg-[#F98B1D]"
        />

        {/* Subtle Corner Pixel Marks */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-2.5 h-1.5 w-1.5 rounded-xs bg-[#1A1A1A]/20"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 h-1.5 w-1.5 rounded-xs bg-[#F98B1D]/60"
        />

        {/* Rotating Charcoal & Tangerine Geometric Squares */}
        <div className="relative flex h-11 w-11 items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute inset-0 rounded-xl border-2 border-[#1A1A1A]/85"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-2 rounded-lg border-2 border-[#F98B1D]"
          />

          <motion.div
            animate={{ scale: [0.85, 1.15, 0.85] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            className="h-2.5 w-2.5 rounded-xs bg-[#1A1A1A]"
          />
        </div>
      </div>

      {label && (
        <span className="font-pixel text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/75">
          {label}
        </span>
      )}
    </div>
  );
}

export function FullScreenLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#E4E2DF]/92 backdrop-blur-md">
      <GeometricSquareLoader label="SYNCXEL STUDIO" />
    </div>
  );
}
