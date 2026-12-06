import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuChevronsRight,
  LuLayers,
  LuClock,
  LuBell,
} from "react-icons/lu";
import { getWhatsAppLink } from "../../../data/siteData";

function getStatusBadgeStyle(status = "") {
  const normalized = status.toLowerCase();
  if (normalized.includes("creating")) {
    return {
      label: "CREATING MODE",
      className: "bg-[#E4E2DF] text-[#1A1A1A]/75 border-[#1A1A1A]/15",
      isCreating: true,
    };
  }
  if (normalized.includes("updating")) {
    return {
      label: "UPDATING MODE",
      className: "bg-[#F98B1D]/20 text-[#1A1A1A] border-[#F98B1D]/40",
      isCreating: false,
    };
  }
  return {
    label: status ? status.toUpperCase() : "ACTIVE",
    className: "bg-emerald-600/15 text-emerald-900 border-emerald-700/25",
    isCreating: false,
  };
}

export default function UiPackCard({ pack, index }) {
  const [imgFailed, setImgFailed] = useState(false);

  const statusMeta = getStatusBadgeStyle(pack.status);
  const hasPlaceholderCheckout =
    !pack.checkoutUrl || pack.checkoutUrl.includes("-id");
  const isAvailableToBuy = !statusMeta.isCreating && !hasPlaceholderCheckout;

  const earlyAccessUrl = getWhatsAppLink(
    `Hi Syncxel Studio! I'm interested in the "${pack.title}" (${pack.category}). Please let me know when it's ready!`,
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      className="group rounded-3xl border-2 border-[#1A1A1A]/14 bg-[#F3F1ED] hover:border-[#F98B1D]/30 overflow-hidden flex flex-col justify-between transition-all duration-200 shadow-[0_2px_12px_rgba(26,26,26,0.04)]">
      <div>
        {/* TOP VISUAL PREVIEW CANVAS */}
        <div className="relative aspect-square w-full bg-[#1A1A1A] border-none border-[#1A1A1A]/10 overflow-hidden">
          {pack.previewImg && !imgFailed ? (
            <img
              src={pack.previewImg}
              alt={`${pack.title} Preview`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-103"
            />
          ) : (
            /* Architectural Wireframe Fallback when preview image isn't uploaded yet */
            <div className="w-full h-full p-5 flex flex-col justify-between text-white select-none bg-gradient-to-br from-[#1A1A1A] to-[#262629]">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#F98B1D]" />
                  <span className="w-2 h-2 rounded-full bg-white/25" />
                  <span className="w-2 h-2 rounded-full bg-white/25" />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-white/50">
                  {pack.category}
                </span>
              </div>

              {/* Stylized Modular Block Wireframe */}
              <div className="my-auto py-3 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-[#F98B1D]/20 border border-[#F98B1D]/40 flex items-center justify-center text-[#F98B1D]">
                    <LuLayers className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="h-2.5 w-2/3 rounded bg-white/20" />
                    <div className="h-2 w-1/3 rounded bg-white/10" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1.5">
                  <div className="h-11 rounded-lg bg-white/[0.06] border border-white/10" />
                  <div className="h-11 rounded-lg bg-[#F98B1D]/15 border border-[#F98B1D]/35" />
                  <div className="h-11 rounded-lg bg-white/[0.06] border border-white/10" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-white/45 pt-2 border-t border-white/10">
                <span>REACT + TAILWIND</span>
                <span>{pack.id.toUpperCase()}</span>
              </div>
            </div>
          )}

          {/* Top-Left Sales / Highlight Tag */}
          {pack.sales && (
            <span className="absolute top-3 left-3 rounded-3xl bg-[#1A1A1A]/90 border border-white/15 px-3.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#F98B1D]">
              {pack.sales}
            </span>
          )}

          {/* Top-Right Price Pill */}
          <div className="absolute top-3 right-3 rounded-xl bg-[#1A1A1A]/95 border border-white/15 px-3 py-1.5 shadow-md">
            <span className="font-mono text-xs sm:text-sm font-bold text-white">
              {pack.price}
            </span>
          </div>
        </div>

        {/* CARD BODY */}
        <div className="p-6">
          {/* Category & Build Status Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <span className="rounded-lg bg-[#1A1A1A] px-2.5 py-1  text-[9px] uppercase tracking-wider text-white">
              {pack.category}
            </span>

            <span
              className={`inline-flex items-center gap-2.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-bold ${statusMeta.className}`}>
              <LuClock className="w-3 h-3" />
              {statusMeta.label}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1A1A1A]">
            {pack.title}
          </h2>

          <p className="mt-2.5 px-2 text-xs sm:text-[13px] leading-relaxed text-[#1A1A1A]/75">
            {pack.description}
          </p>
        </div>
      </div>

      {/* BOTTOM ACTION BAR */}
      <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        {isAvailableToBuy ? (
          <a
            href={pack.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/buy flex-1 inline-flex items-center justify-between rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[10px] uppercase tracking-wider pl-3.5 pr-1.5 py-1.5 transition-colors shadow-2xs">
            <span>BUY PACK ({pack.price})</span>
            <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover/buy:translate-x-0.5">
              <LuChevronsRight className="w-4 h-4" />
            </span>
          </a>
        ) : (
          <a
            href={earlyAccessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-3 rounded-3xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-[#F98B1D] hover:border-[#F98B1D] text-[#1A1A1A] py-3 px-2.5 text-[10px] uppercase tracking-wider transition-colors">
            <LuBell className="w-4 h-4 text-[#E0760C] animate-pulse" />
            <span>Early Access ({pack.price})</span>
          </a>
        )}

        {pack.demoUrl && (
          <a
            href={pack.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-3xl bg-[#1A1A1A] hover:bg-[#2E2E2E] text-white px-5 py-3 font-mono text-[10px] uppercase tracking-wider transition-colors shrink-0">
            <span>PREVIEW</span>
            <LuArrowUpRight className="w-3.5 h-3.5 text-[#F98B1D]" />
          </a>
        )}
      </div>
    </motion.article>
  );
}
