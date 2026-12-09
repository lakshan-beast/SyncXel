/**
 * @component CopyCommandButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description CLI package install pill with mobile-safe clipboard copy and spring icon morph feedback.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCopy, FiCheck } from "react-icons/fi";

export default function CopyCommandButton({
  command = "npx syncxel-ui@latest init",
  className = "",
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Fallback for older mobile browsers
      const textarea = document.createElement("textarea");
      textarea.value = command;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.97 }}
      className={`
        group inline-flex items-center justify-between gap-4 px-4 py-2.5
        bg-zinc-900 hover:bg-zinc-800/90 border border-zinc-700/80 hover:border-zinc-500
        text-zinc-200 font-mono text-xs rounded-xl
        shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)]
        cursor-pointer select-none transition-colors duration-200
        ${className}
      `}>
      <span className="flex items-center gap-2">
        <span className="text-indigo-400 select-none">$</span>
        <span>{command}</span>
      </span>

      <span className="p-1.5 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 text-zinc-400 group-hover:text-white transition-colors">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}>
              <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}>
              <FiCopy className="w-3.5 h-3.5" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
