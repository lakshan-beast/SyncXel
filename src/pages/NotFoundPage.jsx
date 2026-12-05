import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuChevronsRight,
  LuArrowUpRight,
  LuLayoutGrid,
  LuLayers,
  LuBriefcase,
  LuCode,
} from "react-icons/lu";

const RECOVERY_ROUTES = [
  {
    code: "01",
    label: "Studio Home",
    desc: "Return to the main overview",
    path: "/",
    icon: LuLayoutGrid,
  },
  {
    code: "02",
    label: "Work & Live Demos",
    desc: "Test LS Fashion & Vesper live",
    path: "/projects",
    icon: LuLayers,
  },
  {
    code: "03",
    label: "Services & Options",
    desc: "Explore 10-day build sprints",
    path: "/services",
    icon: LuBriefcase,
  },
  {
    code: "04",
    label: "Free UI Vault",
    desc: "100+ React & Tailwind blocks",
    path: "/components",
    icon: LuCode,
  },
];

export default function NotFoundPage() {
  const location = useLocation();

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-20 px-5 sm:px-10 lg:px-14 flex items-center">
      {/* Decorative Corner Pixel Clusters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-8 hidden md:grid grid-cols-3 gap-1.5 opacity-65">
        <span className="w-5 h-5 bg-[#D4D0C8]" />
        <span className="w-5 h-5 bg-transparent" />
        <span className="w-5 h-5 bg-white/85" />
        <span className="w-5 h-5 bg-transparent" />
        <span className="w-5 h-5 bg-[#F98B1D]/50" />
        <span className="w-5 h-5 bg-[#D4D0C8]" />
      </div>

      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-6 hidden lg:block select-none">
        <span className="font-pixel text-[8rem] leading-none tracking-tight text-white/75">
          404
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-7 sm:p-11 lg:p-14 shadow-[0_2px_14px_rgba(26,26,26,0.04)]">
          {/* Top Status & Requested Path */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
                ( ERR // 404 )
              </span>
              <span className="rounded bg-[#1A1A1A] px-2.5 py-1 font-pixel text-[10px] uppercase tracking-wider text-[#F98B1D]">
                ROUTE NOT FOUND
              </span>
            </div>

            <span className="rounded-lg border border-[#1A1A1A]/10 bg-[#E4E2DF] px-3 py-1 font-mono text-[11px] text-[#1A1A1A]/75 truncate max-w-full">
              PATH:{" "}
              <strong className="text-[#1A1A1A]">{location.pathname}</strong>
            </span>
          </div>

          {/* Stepped Architectural Headline */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              DEAD END.
            </h1>
            <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              THIS PAGE DOES
            </p>
            <p className="pl-8 sm:pl-24 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
              NOT EXIST.
            </p>
          </div>

          <p className="mt-6 max-w-xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1A1A1A]/75">
            The link you followed may have been moved, renamed, or mistyped.
            Head back to the studio terminal or jump directly to one of our
            active sections below.
          </p>

          {/* Primary Back Home CTA */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-3.5 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[11px] sm:text-xs tracking-wider uppercase pl-4 pr-1.5 py-1.5 transition-all duration-200 shadow-xs">
              <span>BACK TO HOME</span>
              <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5">
                <LuChevronsRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white px-5 py-3.5 font-pixel text-[11px] sm:text-xs tracking-wider uppercase text-[#1A1A1A] transition-colors">
              START A PROJECT
            </Link>
          </div>

          {/* 4 Quick Recovery Destination Cards */}
          <div className="mt-10 pt-8 border-t border-[#1A1A1A]/10">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/60 block mb-4">
              QUICK DIRECTORY // JUMP TO
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {RECOVERY_ROUTES.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="group rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white p-4 flex flex-col justify-between transition-all duration-150">
                    <div className="flex items-center justify-between mb-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3F1ED] group-hover:bg-[#F98B1D] text-[#1A1A1A] transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <LuArrowUpRight className="w-4 h-4 opacity-45 group-hover:opacity-100 group-hover:text-[#F98B1D]" />
                    </div>

                    <div>
                      <p className="text-xs sm:text-sm font-bold">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-[11px] opacity-70">
                        {item.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
