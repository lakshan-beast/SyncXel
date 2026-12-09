
/**
 * @component SoundwaveButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion
 * @description Interactive audio-sync action button featuring animated multi-bar frequency equalizer waves.
 */

import React from "react";
import { motion } from "framer-motion";

const WAVE_BARS = [
  { max: "45%", duration: 0.55 },
  { max: "95%", duration: 0.45 },
  { max: "35%", duration: 0.65 },
  { max: "100%", duration: 0.5 },
  { max: "60%", duration: 0.6 },
];

export default function SoundwaveButton({
  text = "Audio Sync",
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
      className={`
        group inline-flex items-center justify-center gap-3.5 px-6 py-3.5
        bg-gradient-to-r from-slate-950 via-indigo-950 to-purple-950
        border border-indigo-500/45 hover:border-indigo-400
        text-indigo-200 hover:text-white font-bold text-xs tracking-widest uppercase rounded-2xl
        shadow-[0_10px_25px_-5px_rgba(99,102,241,0.25)]
        hover:shadow-[0_15px_35px_-5px_rgba(129,140,248,0.45)]
        cursor-pointer select-none transition-all duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}>
      <span>{text}</span>

      {/* Animated Equalizer Bars */}
      <span aria-hidden="true" className="flex items-end gap-1 h-4">
        {WAVE_BARS.map((bar, index) => (
          <motion.span
            key={index}
            animate={{ height: ["20%", bar.max, "20%"] }}
            transition={{
              repeat: Infinity,
              duration: bar.duration,
              ease: "easeInOut",
              delay: index * 0.08,
            }}
            className="w-1 bg-gradient-to-t from-indigo-400 to-fuchsia-400 rounded-full shadow-[0_0_6px_#818cf8]"
          />
        ))}
      </span>
    </motion.button>
  );
}
