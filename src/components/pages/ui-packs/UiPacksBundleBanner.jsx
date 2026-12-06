import React from "react";
import { Link } from "react-router-dom";
import { LuChevronsRight, LuCode } from "react-icons/lu";
import { getWhatsAppLink } from "../../../data/siteData";

export default function UiPacksBundleBanner() {
  const customPackUrl = getWhatsAppLink(
    "Hi Syncxel Studio! I'm interested in getting a custom UI pack or bundling multiple Pro UI Packs."
  );

  return (
    <section className="w-full bg-[#DCD9D3] text-[#1A1A1A] py-14 sm:py-20 px-5 sm:px-10 lg:px-14 border-t border-[#1A1A1A]/12">
      <div className="max-w-[1440px] mx-auto rounded-2xl border border-[#1A1A1A] bg-[#1A1A1A] p-7 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#F98B1D]">
            <LuCode className="w-3.5 h-3.5" />
            AGENCY &amp; FREELANCER BUNDLES
          </span>

          <h2 className="text-xl sm:text-3xl font-bold tracking-tight">
            Building multiple client websites? Bundle packs or explore 100+
            free components.
          </h2>

          <p className="text-xs sm:text-sm text-[#E4E2DF]/75 leading-relaxed">
            Every Pro UI Pack includes clean, copy-paste React + Tailwind JSX
            with commercial rights for unlimited client projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={customPackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-between gap-5 rounded-3xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] text-[10px] uppercase tracking-wider pl-6 pr-1.5 py-2 transition-colors w-full sm:w-fit"
          >
            <span>REQUEST MULTI-PACK BUNDLE</span>
            <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
              <LuChevronsRight className="w-4 h-4" />
            </span>
          </a>

          <Link
            to="/components"
            className="inline-flex items-center justify-center rounded-3xl border border-white/15 bg-white/[0.07] hover:bg-white/[0.14] px-6 py-3 text-[10px] uppercase tracking-wider text-white transition-colors w-full sm:w-fit"
          >
            FREE VAULT (100+)
          </Link>
        </div>
      </div>
    </section>
  );
}