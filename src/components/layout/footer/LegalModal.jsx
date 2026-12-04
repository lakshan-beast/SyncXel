import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuX,
  LuShieldCheck,
  LuFileText,
  LuScale,
  LuBadgeCheck,
} from "react-icons/lu";
import { LEGAL_POLICIES, STUDIO_CONFIG } from "../../../data/siteData";

const TABS = [
  { id: "terms", label: "Terms of Service", icon: LuFileText },
  { id: "licenses", label: "Licenses & Refunds", icon: LuScale },
  { id: "privacy", label: "Privacy Policy", icon: LuShieldCheck },
];

export default function LegalModal({ isOpen, initialTab = "terms", onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab);
  }, [initialTab]);

  // Escape key එකෙන් modal එක close වෙන්න සහ background scroll lock කරන්න
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const currentPolicies = LEGAL_POLICIES[activeTab] || LEGAL_POLICIES.terms;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1A1A1A]/55 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[86vh] flex flex-col rounded-2xl border border-[#1A1A1A]/15 bg-[#E4E2DF] text-[#1A1A1A] shadow-2xl overflow-hidden">
            {/* Top Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1A1A1A]/10 bg-[#ECEAE7] px-6 py-5">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-xs bg-[#F98B1D]" />
                  <span className="font-pixel text-[10px] uppercase tracking-wider text-[#1A1A1A]/70">
                    STUDIO GOVERNANCE // 2026
                  </span>
                </div>
                <h2
                  id="legal-modal-title"
                  className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-[#1A1A1A]">
                  Syncxel Studio Legal &amp; Policies
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close legal policies"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A1A1A] text-white transition-colors hover:bg-[#F98B1D] hover:text-[#1A1A1A] cursor-pointer">
                <LuX className="h-4 w-4" />
              </button>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#1A1A1A]/10 bg-[#DCD9D3]/70 px-6 py-3">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1A1A1A] text-white shadow-xs"
                        : "bg-[#ECEAE7] text-[#1A1A1A]/75 hover:bg-white hover:text-[#1A1A1A]"
                    }`}>
                    <Icon
                      className={`h-3.5 w-3.5 ${
                        isActive ? "text-[#F98B1D]" : "text-[#1A1A1A]/60"
                      }`}
                    />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Policies Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3.5">
              {currentPolicies.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#1A1A1A]/10 bg-[#ECEAE7] p-4 sm:p-5">
                  <div className="flex items-start gap-2.5">
                    <LuBadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F98B1D]" />
                    <div>
                      <h3 className="text-sm font-bold text-[#1A1A1A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#1A1A1A]/80">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#1A1A1A]/10 bg-[#ECEAE7] px-6 py-4 text-xs text-[#1A1A1A]/70">
              <span>
                Questions about terms or order support?{" "}
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="font-semibold text-[#1A1A1A] underline decoration-[#F98B1D] underline-offset-2">
                  {STUDIO_CONFIG.email}
                </a>
              </span>

              <button
                type="button"
                onClick={onClose}
                className="self-end sm:self-auto rounded-lg bg-[#1A1A1A] px-4 py-2 font-pixel text-[10px] uppercase tracking-wider text-white transition-colors hover:bg-[#F98B1D] hover:text-[#1A1A1A] cursor-pointer">
                GOT IT
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
