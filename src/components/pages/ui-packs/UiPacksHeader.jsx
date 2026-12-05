import React from "react";
import { motion } from "framer-motion";
import { LuPackage, LuShieldCheck, LuSparkles } from "react-icons/lu";
import GitHubStarButton from "../../common/GitHubStarButton";

export default function UiPacksHeader({
  categories,
  activeCategory,
  onSelectCategory,
  statusFilter,
  onSelectStatusFilter,
  totalPacks,
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-10 sm:pb-14 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-4 hidden lg:block select-none">
        <span className="font-pixel text-[6rem] leading-none tracking-tight text-white/75">
          UI Packs
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Top Row: Title + GitHub Star */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
                ( DEVHUB // SECTION PACKS )
              </span>
              <span className="font-pixel text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#1A1A1A] text-[#F98B1D]">
                {totalPacks} MODULAR PACKS
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
                PRO UI SECTION PACKS.
              </h1>
              <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.2rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
                DROP IN &amp; DEPLOY.
              </p>
            </div>

            <p className="mt-4 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
              Multi-variant React, Tailwind CSS, and Framer Motion section
              packs— Navbars, Heroes, Auth flows, Pricing tables, and
              Footers—crafted for fast client and SaaS builds.
            </p>

            {/* Quick Trust Metadata */}
            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-mono text-[#1A1A1A]/75">
              <span className="inline-flex items-center gap-1.5">
                <LuPackage className="w-4 h-4 text-[#F98B1D]" />
                Multi-Variant JSX Files
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuSparkles className="w-4 h-4 text-[#F98B1D]" />
                Tailwind CSS + Motion
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuShieldCheck className="w-4 h-4 text-emerald-700" />
                Commercial License via Lemon Squeezy
              </span>
            </div>
          </motion.div>

          <GitHubStarButton className="h-11 self-start lg:self-auto shrink-0" />
        </div>

        {/* Filter Controls */}
        <div className="mt-9 pt-6 border-t border-[#1A1A1A]/10 space-y-4">
          {/* Status Filter Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1A1A1A]/65">
              FILTER BY SECTION CATEGORY
            </span>

            <div className="inline-flex items-center rounded-xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-1">
              {[
                { id: "all", label: "All Packs" },
                { id: "active", label: "Active / Live" },
                { id: "creating", label: "Creating Mode" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectStatusFilter(tab.id)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? "bg-[#1A1A1A] text-white"
                      : "text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
                  }`}>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-2xs"
                      : "bg-[#F3F1ED] text-[#1A1A1A]/80 border-[#1A1A1A]/12 hover:bg-white hover:text-[#1A1A1A]"
                  }`}>
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
