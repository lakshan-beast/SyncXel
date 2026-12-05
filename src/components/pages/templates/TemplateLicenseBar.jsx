import React from "react";
import { Link } from "react-router-dom";
import {
  LuFileCode2,
  LuShieldCheck,
  LuZap,
  LuChevronsRight,
} from "react-icons/lu";

export default function TemplateLicenseBar() {
  return (
    <section className="w-full bg-[#DCD9D3] text-[#1A1A1A] py-14 sm:py-20 px-5 sm:px-10 lg:px-14 border-t border-[#1A1A1A]/12">
      <div className="max-w-[1440px] mx-auto space-y-8">
        {/* 3 License & Delivery Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F98B1D] mb-4">
              <LuFileCode2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Clean Modular Source Code
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#1A1A1A]/75">
              Organized React + Vite project structure with clean Tailwind CSS
              classes—zero bloated dependencies or locked page builders.
            </p>
          </div>

          <div className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F98B1D] mb-4">
              <LuShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Commercial Project License
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#1A1A1A]/75">
              Use any purchased template to build unlimited personal websites or
              paid client projects. Repackaging or reselling raw source files is
              prohibited.
            </p>
          </div>

          <div className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F98B1D] mb-4">
              <LuZap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Instant Lemon Squeezy Delivery
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#1A1A1A]/75">
              Immediate ZIP download and license receipt right after checkout,
              plus verified bug-fix support if you hit any code issue.
            </p>
          </div>
        </div>

        {/* Custom Template Request Strip */}
        <div className="rounded-2xl border border-[#1A1A1A] bg-[#1A1A1A] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-pixel text-[9px] uppercase tracking-wider text-[#F98B1D]">
              NEED A CUSTOM TEMPLATE OR STOREFRONT?
            </span>
            <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight">
              Want us to customize a template with your brand, domain &amp;
              products?
            </h3>
          </div>

          <Link
            to="/services"
            className="group shrink-0 inline-flex items-center gap-3 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[10px] uppercase tracking-wider pl-4 pr-1.5 py-1.5 transition-colors">
            <span>VIEW STUDIO SERVICES</span>
            <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A]">
              <LuChevronsRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
