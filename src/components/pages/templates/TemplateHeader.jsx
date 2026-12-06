import React from "react";
import { motion } from "framer-motion";
import { LuShieldCheck, LuCode, LuSparkles } from "react-icons/lu";

export default function TemplatesHeader({
  categories,
  activeCategory,
  onSelectCategory,
  counts,
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-12 sm:pb-16 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-4 hidden lg:block select-none">
        <span className="font-pixel text-[6rem] leading-none tracking-tight text-white/75">
          Templates
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl">
          {/* Top Index */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
              ( DEVHUB // STARTER KITS )
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-3.5 py-1 rounded bg-[#1A1A1A] text-[#F98B1D]">
              FULL REACT TEMPLATES
            </span>
          </div>

          {/* Stepped Architectural Headline */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              PRODUCTION TEMPLATES.
            </h1>
            <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              CLEAN SOURCE CODE.
            </p>
            <p className="pl-8 sm:pl-24 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
              LAUNCH IN HOURS.
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1A1A1A]/75">
            Multi-page React, Tailwind CSS, and Framer Motion website templates
            engineered for developers and agencies. Download clean, modular
            codebases via Lemon Squeezy and deploy immediately.
          </p>

          {/* Trust Metadata Strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#1A1A1A]/75">
            <span className="inline-flex items-center gap-2.5 sm:border-r-2 sm:border-[#1A1A1A]/20 sm:pr-3">
              <LuCode className="w-4 h-4 text-[#F98B1D]" />
              React + Vite + Tailwind CSS
            </span>
            <span className="inline-flex items-center gap-2.5 sm:border-r-2 sm:border-[#1A1A1A]/20 sm:pr-3">
              <LuSparkles className="w-4 h-4 text-[#F98B1D]" />
              Framer Motion Integrated
            </span>
            <span className="inline-flex items-center gap-2.5">
              <LuShieldCheck className="w-4 h-4 text-emerald-700" />
              Commercial Client License Included
            </span>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-10 pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs"
                    : "bg-[#F3F1ED] text-[#1A1A1A]/80 border-[#1A1A1A]/12 hover:bg-white hover:text-[#1A1A1A]"
                }`}>
                <span>{cat}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-[#F98B1D] text-[#1A1A1A]"
                      : "bg-[#E4E2DF] text-[#1A1A1A]/70"
                  }`}>
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
