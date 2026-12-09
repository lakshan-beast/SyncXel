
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
