/**
 * @component AsyncSubmitButton
 * @author SyncXel Studio (syncxel.com)
 * @install npm install framer-motion react-icons
 * @description Stateful async action button with smooth AnimatePresence transitions across idle, loading, and success states.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiLoader, FiSend } from "react-icons/fi";

export default function AsyncSubmitButton({
  idleText = "Save Changes",
  loadingText = "Saving...",
  successText = "Saved!",
  onAsyncClick,
  className = "",
}) {
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success"

  const handleClick = async () => {
    if (status !== "idle") return;
    setStatus("loading");

    try {
      if (onAsyncClick) {
        await onAsyncClick();
      } else {
        // Demo fallback delay for preview mode
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }
      setStatus("success");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={status === "loading"}
      whileTap={status === "idle" ? { scale: 0.96 } : {}}
      className={`
        relative inline-flex items-center justify-center min-w-[165px] px-6 py-3.5
        font-bold text-xs tracking-wide rounded-2xl overflow-hidden
        cursor-pointer select-none transition-colors duration-300
        ${
          status === "success"
            ? "bg-emerald-500 text-slate-950 shadow-[0_10px_25px_-5px_rgba(16,185,129,0.5)]"
            : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_10px_25px_-5px_rgba(79,70,229,0.45)]"
        }
        ${className}
      `}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "idle" && (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2">
            <FiSend className="w-3.5 h-3.5" />
            <span>{idleText}</span>
          </motion.span>
        )}

        {status === "loading" && (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-2">
            <FiLoader className="w-4 h-4 animate-spin" />
            <span>{loadingText}</span>
          </motion.span>
        )}

        {status === "success" && (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 500, damping: 20 }}
            className="flex items-center gap-2">
            <FiCheck className="w-4 h-4 stroke-[3]" />
            <span>{successText}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
