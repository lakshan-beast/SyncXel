import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuChevronsRight,
  LuCheck,
  LuUsers,
  LuLayoutTemplate,
} from "react-icons/lu";

export default function TemplateCard({ kit, index }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
      className="group rounded-2xl border-2 border-[#1A1A1A]/14 bg-[#F3F1ED] hover:border-[#F98B1D]/30 overflow-hidden flex flex-col justify-between transition-all duration-200 shadow-[0_2px_14px_rgba(26,26,26,0.04)]">
      <div>
        {/* BROWSER WINDOW PREVIEW FRAME */}
        <div className="border-b border-[#1A1A1A]/10 bg-[#1A1A1A]">
          {/* Browser Chrome Top Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#141414]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F98B1D]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            </div>

            <span className="font-mono text-[10px] text-white/55 truncate max-w-[200px] sm:max-w-[260px]">
              {kit.demoUrl
                ? kit.demoUrl.replace(/^https?:\/\//, "")
                : "syncxel.vercel.app"}
            </span>

            {kit.demoUrl && (
              <a
                href={kit.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-mono text-[9px] uppercase text-[#F98B1D] hover:underline">
                <span>LIVE</span>
                <LuArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>

          {/* Preview Screenshot */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1A1A1A]">
            {kit.previewImg && !imgFailed ? (
              <img
                src={kit.previewImg}
                alt={`${kit.title} Live Preview`}
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white/70">
                <LuLayoutTemplate className="w-10 h-10 text-[#F98B1D] mb-2" />
                <p className="font-pixel text-xs uppercase text-white">
                  {kit.title}
                </p>
              </div>
            )}

            {/* Price Pill Overlay */}
            <div className="absolute top-3 right-3 rounded-3xl bg-[#1A1A1A]/95 border border-white/15 px-4.5 py-1.5 shadow-md">
              <span className="font-mono text-sm font-bold text-[#F98B1D]">
                {kit.price}
              </span>
              <span className="ml-2 font-mono text-[10px] text-white/70">
                USD
              </span>
            </div>
          </div>
        </div>

        {/* CARD CONTENT BODY */}
        <div className="p-6 sm:p-8">
          {/* Category & Social Proof Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="rounded-lg bg-[#1A1A1A] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-white">
              {kit.category}
            </span>

            {kit.sales && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F98B1D]/18 px-2.5 py-1 font-mono text-[11px] font-bold text-[#1A1A1A]">
                <LuUsers className="w-3.5 h-3.5 text-[#E0760C]" />
                {kit.sales}
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A]">
            {kit.title}
          </h2>

          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            {kit.description}
          </p>

          {/* Included Sections Checklist */}
          {kit.includedSections && kit.includedSections.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#1A1A1A]/10">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/55 block mb-2.5">
                INCLUDED IN PACKAGE
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {kit.includedSections.map((sec) => (
                  <div
                    key={sec}
                    className="flex items-center gap-2 text-xs font-semibold text-[#1A1A1A]/85">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#1A1A1A] text-[#F98B1D]">
                      <LuCheck className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{sec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Chips */}
          {kit.stack && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {kit.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#1A1A1A]/10 bg-[#E4E2DF] px-3.5 py-0.5 text-[10px] font-semibold text-[#1A1A1A]/80">
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM CHECKOUT & LIVE DEMO ACTIONS */}
      <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5">
          {/* Primary Buy Button (Lemon Squeezy) */}
          <a
            href={kit.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/buy flex-1 inline-flex items-center justify-between rounded-3xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider pl-6 pr-1.5 py-1.5 transition-colors shadow-xs">
            <span>BUY TEMPLATE ({kit.price})</span>
            <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover/buy:translate-x-0.5">
              <LuChevronsRight className="w-4 h-4" />
            </span>
          </a>

          {/* Live Preview Button */}
          {kit.demoUrl && (
            <a
              href={kit.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-4 rounded-3xl bg-[#1A1A1A] hover:bg-[#2E2E2E] text-white px-5 py-4 sm:py-3 font-mono text-[10px] uppercase tracking-wider transition-colors">
              <span>LIVE DEMO</span>
              <LuArrowUpRight className="w-4 h-4 text-[#F98B1D]" />
            </a>
          )}
        </div>

        {/* Non-Developer Conversion Line (Dual-Purpose Capture) */}
        <div className="pt-2 border-t border-[#1A1A1A]/8 flex items-center justify-between gap-2 text-[11px] text-[#1A1A1A]/65">
          <span>Not a developer? Want us to customize &amp; launch this?</span>
          <Link
            to={`/contact?option=live-demo&ref=${encodeURIComponent(kit.title)}`}
            className="font-bold text-[#1A1A1A] hover:text-[#E0760C] underline decoration-[#F98B1D] underline-offset-2 shrink-0">
            Hire Studio →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
