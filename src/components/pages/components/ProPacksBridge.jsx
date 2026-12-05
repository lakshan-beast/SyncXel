import React from "react";
import { Link } from "react-router-dom";
import { LuChevronsRight, LuPackage } from "react-icons/lu";

export default function ProPacksBridge() {
  return (
    <section className="w-full bg-[#DCD9D3] text-[#1A1A1A] py-14 sm:py-20 px-5 sm:px-10 lg:px-14 border-t border-[#1A1A1A]/12">
      <div className="max-w-[1440px] mx-auto rounded-2xl border border-[#1A1A1A] bg-[#1A1A1A] p-7 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 font-pixel text-[9px] uppercase tracking-wider text-[#F98B1D]">
            <LuPackage className="w-3.5 h-3.5" />
            UPGRADE YOUR WORKFLOW // 8 PRO PACKS
          </span>

          <h2 className="text-xl sm:text-3xl font-bold tracking-tight">
            Need full Navbars, Heroes, Auth, Pricing &amp; Footer sections?
          </h2>

          <p className="text-xs sm:text-sm text-[#E4E2DF]/75 leading-relaxed">
            Skip assembling individual buttons from scratch. Grab our 8
            multi-variant Pro UI Section Packs with commercial licenses via
            Lemon Squeezy.
          </p>
        </div>

        <Link
          to="/ui-packs"
          className="group shrink-0 self-start lg:self-auto inline-flex items-center gap-3.5 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[11px] uppercase tracking-wider pl-4 pr-1.5 py-1.5 transition-colors">
          <span>EXPLORE 8 PRO PACKS</span>
          <span className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
            <LuChevronsRight className="w-4 h-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
