import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuWifiOff, LuRefreshCw, LuWifi } from "react-icons/lu";

export default function ConnectionLostGuard() {
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== "undefined" ? !navigator.onLine : false,
  );
  const [checking, setChecking] = useState(false);
  const [justRestored, setJustRestored] = useState(false);

  useEffect(() => {
    const handleOffline = () => {
      setIsOffline(true);
      setJustRestored(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setJustRestored(true);
      setTimeout(() => setJustRestored(false), 3200);
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const handleManualRetry = async () => {
    setChecking(true);
    try {
      // Real connectivity check (cache-busted request)
      await fetch(`${window.location.origin}/?ping=${Date.now()}`, {
        method: "HEAD",
        cache: "no-store",
      });
      setIsOffline(false);
      setJustRestored(true);
      setTimeout(() => setJustRestored(false), 3200);
    } catch {
      if (navigator.onLine) {
        setIsOffline(false);
      }
    } finally {
      setTimeout(() => setChecking(false), 450);
    }
  };

  return (
    <>
      {/* FULL-SCREEN CONNECTION LOST OVERLAY */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="offline-heading"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#E4E2DF]/96 backdrop-blur-md p-5 sm:p-10">
            <div className="w-full max-w-2xl rounded-2xl border border-[#1A1A1A]/15 bg-[#F3F1ED] p-7 sm:p-11 shadow-2xl">
              {/* Top Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F98B1D]">
                    <LuWifiOff className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.18em] text-[#1A1A1A]/70">
                    ( NET // OFFLINE )
                  </span>
                </div>

                <span className="inline-flex items-center gap-4 rounded-lg bg-[#1A1A1A] px-4 py-1 font-mono text-[9px] uppercase tracking-wider text-[#F98B1D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F98B1D] animate-ping" />
                  NO INTERNET
                </span>
              </div>

              {/* Stepped Architectural Headline */}
              <div className="space-y-1">
                <h2
                  id="offline-heading"
                  className="text-2xl sm:text-4xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.08]">
                  CONNECTION LOST.
                </h2>
                <p className="pl-3 sm:pl-8 text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.08]">
                  WAITING FOR SIGNAL.
                </p>
              </div>

              <p className="mt-5 text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75 text-justify">
                It looks like your Wi-Fi or mobile data disconnected. Check your
                network connection—this screen will automatically close as soon
                as you are back online.
              </p>

              {/* Retry Button */}
              <div className="mt-8 pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleManualRetry}
                  disabled={checking}
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] disabled:opacity-70 text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider px-5 py-3.5 transition-colors cursor-pointer">
                  <LuRefreshCw
                    className={`w-4 h-4 ${checking ? "animate-spin" : ""}`}
                  />
                  <span>{checking ? "CHECKING..." : "RETRY CONNECTION"}</span>
                </button>

                <span className="font-mono text-[11px] text-[#1A1A1A]/55">
                  AUTO-SYNC ACTIVE
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BRIEF "BACK ONLINE" TOAST PILL */}
      <AnimatePresence>
        {justRestored && !isOffline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] inline-flex items-center gap-2 rounded-xl border border-[#1A1A1A]/15 bg-[#1A1A1A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
            <LuWifi className="w-4 h-4 text-emerald-400" />
            <span>Back online — connection restored</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
