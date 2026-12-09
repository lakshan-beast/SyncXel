// import { motion } from "framer-motion";
// import { FaFacebook, FaWhatsapp, FaPhone } from "react-icons/fa6";

// // 20. Quantum Flux Slide Button - Optimized
// export default function QuantumFluxButton() {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.04 }}
//       whileTap={{ scale: 0.95 }}
//       className="relative px-8 py-3 bg-slate-950 border border-violet-500/40 text-violet-300 font-baloo text-xs rounded-xl overflow-hidden cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.2)] group h-12 flex items-center justify-center select-none"
//     >
//       {/* Primary Text */}
//       <span className="relative z-10 block transition-transform duration-300 group-hover:-translate-y-8">
//         Follow Me
//       </span>

//       {/* Social Icons Container */}
//       <div className="absolute inset-0 flex items-center justify-center text-cyan-400 translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
//         <ul className="flex flex-row gap-5 items-center">
//           <li>
//             <a
//               href="https://facebook.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="hover:text-white transition-colors"
//             >
//               <FaFacebook className="w-4 h-4" />
//             </a>
//           </li>
//           <li>
//             <a
//               href="https://whatsapp.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="hover:text-white transition-colors"
//             >
//               <FaWhatsapp className="w-4 h-4" />
//             </a>
//           </li>
//           <li>
//             <a
//               href="tel:+94000000000"
//               className="hover:text-white transition-colors"
//             >
//               <FaPhone className="w-4 h-4" />
//             </a>
//           </li>
//         </ul>
//       </div>
//     </motion.div>
//   );
// }

// import { motion } from "framer-motion";
// import { FaFacebook, FaWhatsapp, FaPhone } from "react-icons/fa6";

// export default function QuantumFluxButton() {
//   return (
//     <motion.div
//       whileHover={{
//         scale: 1.05,
//         boxShadow: "0 15px 35px rgba(20, 184, 166, 0.4)",
//       }}
//       whileTap={{ scale: 0.95 }}
//       className="relative px-8 py-4 bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 text-white font-baloo text-xs rounded-2xl overflow-hidden cursor-pointer shadow-[0_11px_25px_rgba(20,184,166,0.3)] group h-12 flex items-center justify-center select-none border border-teal-200/40">
//       {/* Primary Text */}
//       <span className="relative z-10 block transition-transform duration-300 group-hover:-translate-y-10 font-bold tracking-widest text-lg drop-shadow-md">
//         Connect Now
//       </span>

//       {/* Social Icons Container with Cyber Teal/Emerald Theme */}
//       <div className="absolute inset-0 flex items-center justify-center translate-y-20 group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-r from-cyan-700 via-teal-700 to-emerald-700">
//         <ul className="flex flex-row gap-6 items-center text-white">
//           <li>
//             <a
//               href="https://facebook.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="hover:text-amber-300 transition-colors duration-200">
//               <FaFacebook className="w-5 h-5 drop-shadow-md" />
//             </a>
//           </li>
//           <li>
//             <a
//               href="https://whatsapp.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="hover:text-blue-300 transition-colors duration-200">
//               <FaWhatsapp className="w-5 h-5 drop-shadow-md" />
//             </a>
//           </li>
//           <li>
//             <a
//               href="tel:+94000000000"
//               className="hover:text-rose-300 transition-colors duration-200">
//               <FaPhone className="w-5 h-5 drop-shadow-md" />
//             </a>
//           </li>
//         </ul>
//       </div>
//     </motion.div>
//   );
// }

/**
 * @component QuantumFluxButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Interactive multi-channel action pill that slides open quick contact links on hover or focus.
 */

import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaWhatsapp, FaEnvelope } from "react-icons/fa6";

const DEFAULT_LINKS = [
  { label: "GitHub", href: "https://github.com", icon: FaGithub },
  { label: "WhatsApp", href: "https://whatsapp.com", icon: FaWhatsapp },
  { label: "Email", href: "mailto:hello@syncxel.com", icon: FaEnvelope },
];

export default function QuantumFluxButton({
  label = "Connect Now",
  links = DEFAULT_LINKS,
  className = "",
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className={`
        group relative inline-flex items-center justify-center h-12 px-9
        bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600
        text-white font-bold text-xs tracking-widest uppercase rounded-2xl
        border border-teal-200/35 shadow-[0_10px_25px_-5px_rgba(20,184,166,0.35)]
        overflow-hidden cursor-pointer select-none
        ${className}
      `}>
      {/* Default visible CTA label */}
      <span className="relative z-10 transition-transform duration-300 ease-out group-hover:-translate-y-10 group-focus-within:-translate-y-10">
        {label}
      </span>

      {/* Revealed social/contact icon bar */}
      <div className="absolute inset-0 flex items-center justify-center gap-5 translate-y-10 group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-r from-cyan-700 via-teal-700 to-emerald-700">
        {links.map(({ label: itemLabel, href, icon: Icon }) => (
          <a
            key={itemLabel}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={itemLabel}
            className="p-1.5 text-white/90 hover:text-amber-300 hover:scale-115 transition-all duration-200">
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
