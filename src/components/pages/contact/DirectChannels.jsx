import React, { useState } from "react";
import { LuCopy, LuCheck, LuArrowUpRight, LuZap } from "react-icons/lu";
import { FaWhatsapp, FaTelegram, FaGithub } from "react-icons/fa6";
import { STUDIO_CONFIG, getWhatsAppLink } from "../../../data/siteData";

const QUICK_SCENARIOS = [
  {
    label: "I run a clothing/fashion page & need a store",
    message:
      "Hi Syncxel Studio! I run a clothing/fashion page and would like to get a website with WhatsApp checkout.",
  },
  {
    label: "I want to customize the LS Fashion live demo",
    message:
      "Hi Syncxel Studio! I checked the LS Fashion demo and want to customize it for my brand.",
  },
  {
    label: "I need a portfolio or service website",
    message:
      "Hi Syncxel Studio! I'm interested in building a clean personal portfolio / service inquiry website.",
  },
  {
    label: "I have a custom website idea to discuss",
    message:
      "Hi Syncxel Studio! I have a custom web project idea and would like to discuss timeline & quote.",
  },
];

export default function DirectChannels() {
  const [copiedType, setCopiedType] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2200);
  };

  const formattedPhone = "+94 7070 46 840";
  const rawTelegram = (
    STUDIO_CONFIG.telegramNumber ||
    STUDIO_CONFIG.whatsappNumber ||
    ""
  ).trim();
  const telegramUrl = rawTelegram.startsWith("http")
    ? rawTelegram
    : /^\+?\d+$/.test(rawTelegram.replace(/\s+/g, ""))
      ? `https://t.me/+${rawTelegram.replace(/\D/g, "")}`
      : `https://t.me/${rawTelegram.replace(/^@/, "")}`;

  return (
    <div className="space-y-6">
      {/* 1-TAP ZERO-TYPING SCENARIO LAUNCHER */}
      <div className="rounded-2xl border border-[#1A1A1A] bg-[#1A1A1A] p-6 sm:p-7 text-white shadow-md">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#F98B1D]">
            <LuZap className="w-3.5 h-3.5" />
            1-TAP INSTANT CHAT (NO TYPING)
          </span>
          <span className="font-mono text-[10px] text-white/55">WHATSAPP</span>
        </div>

        <p className="text-xs text-[#E4E2DF]/80 leading-relaxed mb-8">
          In a hurry? Tap the option that matches you—your message is already
          written and ready to send:
        </p>

        <div className="space-y-2">
          {QUICK_SCENARIOS.map((item, idx) => (
            <a
              key={idx}
              href={getWhatsAppLink(item.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.06] hover:bg-[#F98B1D] hover:border-[#F98B1D] hover:text-[#1A1A1A] px-4 py-3 text-xs font-semibold text-white transition-all duration-150">
              <span>{item.label}</span>
              <LuArrowUpRight className="w-4 h-4 shrink-0 text-[#F98B1D] group-hover:text-[#1A1A1A]" />
            </a>
          ))}
        </div>
      </div>

      {/* DIRECT CHANNELS & 1-CLICK COPY */}
      <div className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6 sm:p-7 space-y-2 sm:space-y-3">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/65 block">
          DIRECT CHANNELS &amp; QUICK COPY
        </span>

        <div className="grid grid-cols-2 gap-1">
          <a
            href={getWhatsAppLink("Hi Syncxel Studio!")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#1A1A1A] hover:bg-[#2E2E2E] text-white py-3 px-3 text-xs font-semibold transition-colors">
            <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp</span>
          </a>

          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-[#1A1A1A]/14 bg-[#E4E2DF] hover:bg-white text-[#1A1A1A] py-3 px-3 text-xs font-semibold transition-colors">
            <FaTelegram className="w-4 h-4 text-[#229ED9]" />
            <span>Telegram</span>
          </a>
        </div>

        {/* Copy Phone Number */}
        <button
          type="button"
          onClick={() => handleCopy(formattedPhone, "phone")}
          className="w-full flex items-center justify-between rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] hover:bg-white px-4 py-3 text-xs font-mono text-[#1A1A1A] transition-colors cursor-pointer">
          <span>{formattedPhone}</span>
          {copiedType === "phone" ? (
            <span className="inline-flex items-center gap-1 font-bold text-[#E0760C]">
              <LuCheck className="w-3.5 h-3.5" />
              COPIED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[#1A1A1A]/60">
              <LuCopy className="w-3.5 h-3.5" />
              COPY NUMBER
            </span>
          )}
        </button>

        {/* Copy Email */}
        <button
          type="button"
          onClick={() => handleCopy(STUDIO_CONFIG.email, "email")}
          className="w-full flex items-center justify-between rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] hover:bg-white px-4 py-3 text-xs font-mono text-[#1A1A1A] transition-colors cursor-pointer">
          <span className="truncate">{STUDIO_CONFIG.email}</span>
          {copiedType === "email" ? (
            <span className="inline-flex items-center gap-1 font-bold text-[#E0760C] shrink-0">
              <LuCheck className="w-3.5 h-3.5" />
              COPIED
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[#1A1A1A]/60 shrink-0">
              <LuCopy className="w-3.5 h-3.5" />
              COPY EMAIL
            </span>
          )}
        </button>

        <a
          href="https://github.com/lakshan-beast"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white px-4 py-3 text-xs font-semibold text-[#1A1A1A] transition-colors">
          <span className="flex items-center gap-2">
            <FaGithub className="w-4 h-4" />
            <span>GitHub (@lakshan-beast)</span>
          </span>
          <LuArrowUpRight className="w-4 h-4 text-[#F98B1D]" />
        </a>
      </div>
    </div>
  );
}
