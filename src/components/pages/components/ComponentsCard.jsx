import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuEye,
  LuCode,
  LuCopy,
  LuCheck,
  LuChevronDown,
  LuChevronUp,
  LuMonitor,
} from "react-icons/lu";

const CANVAS_THEMES = [
  { id: "stone", label: "Warm Stone", bg: "bg-[#E4E2DF]", dot: "bg-[#D5D1C9]" },
  { id: "white", label: "Pure White", bg: "bg-white", dot: "bg-white" },
  {
    id: "dark",
    label: "Charcoal Dark",
    bg: "bg-[#141416]",
    dot: "bg-[#1A1A1A]",
  },
];

export default function ComponentCard({ item }) {
  // Desktop tab: 'preview' | 'code' (Mobile always shows live preview only)
  const [desktopTab, setDesktopTab] = useState("preview");
  const [canvasTheme, setCanvasTheme] = useState("stone");
  const [copied, setCopied] = useState(false);
  const [copiedInSession, setCopiedInSession] = useState(false);
  const [showUseCases, setShowUseCases] = useState(false);

  const safeCode =
    typeof item.code === "string" && item.code.trim()
      ? item.code
      : "// Component source code coming soon";

  // Code string එකෙන් auto-detect කරන real dependencies
  const usesMotion = safeCode.includes("framer-motion");
  const usesIcons = safeCode.includes("react-icons");
  const useCasesList = Array.isArray(item.useCases) ? item.useCases : [];

  const activeCanvas =
    CANVAS_THEMES.find((t) => t.id === canvasTheme) || CANVAS_THEMES[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(safeCode);
    setCopied(true);
    setCopiedInSession(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] overflow-hidden flex flex-col justify-between shadow-[0_2px_12px_rgba(26,26,26,0.04)] transition-colors hover:border-[#1A1A1A]/30">
      <div>
        {/* CARD TOP BAR */}
        <div className="px-5 py-4 border-b border-[#1A1A1A]/10 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#1A1A1A] truncate">
              {item.title}
            </h2>

            {/* Authentic Technical Dependency Pills (No fake copy numbers) */}
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span className="rounded bg-[#E4E2DF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1A1A1A]/80">
                REACT + TAILWIND
              </span>
              {usesMotion && (
                <span className="rounded bg-[#F98B1D]/18 px-2 py-0.5 font-mono text-[10px] font-bold text-[#1A1A1A]">
                  + MOTION
                </span>
              )}
              {usesIcons && (
                <span className="rounded bg-[#1A1A1A]/8 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1A1A1A]/75">
                  + ICONS
                </span>
              )}
              {copiedInSession && (
                <span className="hidden md:inline-flex items-center gap-1 rounded bg-emerald-600/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                  <LuCheck className="w-3 h-3" />
                  COPIED
                </span>
              )}
            </div>
          </div>

          {/* RIGHT CONTROLS: Canvas Theme Dots + Desktop-Only Preview/Code Switch */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Background Switcher Dots (Visible on both Mobile & Desktop when previewing) */}
            {(desktopTab === "preview" || true) && (
              <div
                className={`flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/12 bg-[#E4E2DF] px-2 py-1.5 ${
                  desktopTab === "code" ? "md:hidden" : ""
                }`}
                title="Switch preview background">
                {CANVAS_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setCanvasTheme(theme.id)}
                    aria-label={`Preview on ${theme.label}`}
                    title={theme.label}
                    className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                      theme.dot
                    } ${
                      canvasTheme === theme.id
                        ? "border-[#F98B1D] ring-2 ring-[#F98B1D]/40 scale-110"
                        : "border-[#1A1A1A]/25 opacity-75 hover:opacity-100"
                    }`}
                  />
                ))}
              </div>
            )}

            {/* DESKTOP ONLY: Preview / Code Switcher */}
            <div className="hidden md:flex items-center rounded-xl border border-[#1A1A1A]/12 bg-[#E4E2DF] p-1">
              <button
                type="button"
                onClick={() => setDesktopTab("preview")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-pixel text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                  desktopTab === "preview"
                    ? "bg-[#1A1A1A] text-white"
                    : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
                }`}>
                <LuEye className="w-3 h-3 text-[#F98B1D]" />
                <span>PREVIEW</span>
              </button>

              <button
                type="button"
                onClick={() => setDesktopTab("code")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-pixel text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                  desktopTab === "code"
                    ? "bg-[#1A1A1A] text-white"
                    : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
                }`}>
                <LuCode className="w-3 h-3 text-[#F98B1D]" />
                <span>CODE</span>
              </button>
            </div>
          </div>
        </div>

        {/* STAGE AREA */}
        {/* 1. MOBILE VIEW: Always Interactive Live Preview Only */}
        <div
          className={`md:hidden relative min-h-[230px] p-6 flex items-center justify-center overflow-hidden transition-colors duration-200 ${activeCanvas.bg}`}>
          <div className="relative z-10 flex items-center justify-center w-full">
            {item.component}
          </div>
        </div>

        {/* 2. DESKTOP VIEW: Switches between Interactive Preview & JSX Code */}
        <div className="hidden md:block">
          {desktopTab === "preview" ? (
            <div
              className={`relative min-h-[250px] p-8 flex items-center justify-center overflow-hidden transition-colors duration-200 ${activeCanvas.bg}`}>
              <div className="relative z-10 flex items-center justify-center w-full">
                {item.component}
              </div>
            </div>
          ) : (
            <div className="relative bg-[#141416] text-[#E4E2DF] h-[250px] flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-[#1A1A1A] text-[10px] font-mono text-white/60">
                <span>Component.jsx</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 rounded-md bg-white/10 hover:bg-[#F98B1D] hover:text-[#1A1A1A] px-2.5 py-1 font-bold text-white transition-colors cursor-pointer">
                  {copied ? (
                    <>
                      <LuCheck className="w-3 h-3" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <LuCopy className="w-3 h-3" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="p-4 text-xs font-mono leading-relaxed overflow-auto flex-1 text-emerald-200/90 selection:bg-[#F98B1D] selection:text-[#1A1A1A]">
                <code>{safeCode}</code>
              </pre>
            </div>
          )}
        </div>
      </div>

      {/* CARD BOTTOM DETAILS & ACTIONS */}
      <div className="px-5 py-4 border-t border-[#1A1A1A]/10 bg-[#F3F1ED] space-y-3">
        {item.description && (
          <p className="text-xs leading-relaxed text-[#1A1A1A]/75 line-clamp-2">
            {item.description}
          </p>
        )}

        {/* Collapsible Use Cases (Hidden by default to keep cards uniform) */}
        {useCasesList.length > 0 && (
          <div>
            <button
              type="button"
              onClick={() => setShowUseCases((prev) => !prev)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#1A1A1A]/75 hover:text-[#F98B1D] transition-colors cursor-pointer">
              <span>Use Cases ({useCasesList.length})</span>
              {showUseCases ? (
                <LuChevronUp className="w-3.5 h-3.5" />
              ) : (
                <LuChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {showUseCases && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden mt-2 space-y-1.5 rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] p-3 text-[11px] text-[#1A1A1A]/85">
                  {useCasesList.map((uc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#F98B1D]" />
                      <span>{uc}</span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* BOTTOM ACTION BAR: Desktop = Copy JSX Button | Mobile = Desktop Notice */}
        <div className="pt-1">
          {/* Desktop Copy Action */}
          <button
            type="button"
            onClick={handleCopyCode}
            className={`hidden md:flex w-full items-center justify-center gap-2 rounded-xl py-2.5 px-4 font-pixel text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
              copied
                ? "bg-emerald-600 text-white"
                : "bg-[#1A1A1A] hover:bg-[#F98B1D] text-white hover:text-[#1A1A1A]"
            }`}>
            {copied ? (
              <>
                <LuCheck className="w-3.5 h-3.5" />
                <span>JSX CODE COPIED TO CLIPBOARD</span>
              </>
            ) : (
              <>
                <LuCopy className="w-3.5 h-3.5 text-[#F98B1D] group-hover:text-[#1A1A1A]" />
                <span>COPY JSX CODE</span>
              </>
            )}
          </button>

          {/* Mobile Interactive-Only Indicator (No copy-paste clutter on phones) */}
          <div className="md:hidden flex items-center justify-between rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] px-3.5 py-2.5 text-[11px] font-mono text-[#1A1A1A]/75">
            <span className="inline-flex items-center gap-1.5">
              <LuMonitor className="w-3.5 h-3.5 text-[#F98B1D]" />
              <span>Open on Desktop to copy JSX</span>
            </span>
            <span className="font-pixel text-[8px] uppercase text-[#1A1A1A]/55">
              LIVE TEST
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
