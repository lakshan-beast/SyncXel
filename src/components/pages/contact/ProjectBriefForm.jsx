import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { LuChevronsRight, LuMail, LuCheck } from "react-icons/lu";
import { FaWhatsapp, FaTelegram } from "react-icons/fa6";
import { STUDIO_CONFIG, getWhatsAppLink } from "../../../data/siteData";

const START_PATHS = [
  { id: "custom-vision", label: "Option 01: Custom Vision" },
  { id: "live-demo", label: "Option 02: Customize Demo" },
  { id: "visual-concept", label: "Option 03: Visual Concept" },
];

const NICHES = [
  { id: "fashion-store", label: "Fashion & Clothing" },
  { id: "d2c-brand", label: "D2C / Retail Store" },
  { id: "portfolio-service", label: "Portfolio / Service" },
  { id: "ui-dev", label: "UI / Dev Inquiry" },
];

export default function ProjectBriefForm() {
  const [searchParams] = useSearchParams();
  const [selectedPath, setSelectedPath] = useState("custom-vision");
  const [selectedNiche, setSelectedNiche] = useState("fashion-store");
  const [name, setName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [reference, setReference] = useState("");
  const [notes, setNotes] = useState("");
  const [copiedTg, setCopiedTg] = useState(false);

  // Services හෝ Projects page එකෙන් එන URL params auto-fill කරගන්නවා
  useEffect(() => {
    const opt = searchParams.get("option");
    const niche = searchParams.get("niche");
    const ref = searchParams.get("ref");

    if (opt && START_PATHS.some((p) => p.id === opt)) setSelectedPath(opt);
    if (niche && NICHES.some((n) => n.id === niche)) setSelectedNiche(niche);
    if (ref) setReference(ref);
  }, [searchParams]);

  const pathLabel =
    START_PATHS.find((p) => p.id === selectedPath)?.label || selectedPath;
  const nicheLabel =
    NICHES.find((n) => n.id === selectedNiche)?.label || selectedNiche;

  const buildFormattedBrief = () => {
    return [
      `Hi Syncxel Studio! Here is my project brief:`,
      `• Path: ${pathLabel}`,
      `• Category: ${nicheLabel}`,
      name.trim() ? `• Name: ${name.trim()}` : null,
      brandName.trim() ? `• Brand/Page: ${brandName.trim()}` : null,
      reference.trim() ? `• Demo/Concept Ref: ${reference.trim()}` : null,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const whatsappBriefUrl = getWhatsAppLink(buildFormattedBrief());

  const handleTelegramSend = () => {
    const text = buildFormattedBrief();
    navigator.clipboard.writeText(text);
    setCopiedTg(true);
    setTimeout(() => setCopiedTg(false), 3000);

    const rawTelegram = (
      STUDIO_CONFIG.telegramNumber ||
      STUDIO_CONFIG.whatsappNumber ||
      ""
    ).trim();
    const tgUrl = rawTelegram.startsWith("http")
      ? rawTelegram
      : /^\+?\d+$/.test(rawTelegram.replace(/\s+/g, ""))
        ? `https://t.me/+${rawTelegram.replace(/\D/g, "")}`
        : `https://t.me/${rawTelegram.replace(/^@/, "")}`;

    window.open(tgUrl, "_blank", "noopener,noreferrer");
  };

  const mailtoUrl = `mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${brandName.trim() || nicheLabel}`,
  )}&body=${encodeURIComponent(buildFormattedBrief())}`;

  return (
    <div className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-6 sm:p-9 shadow-[0_2px_12px_rgba(26,26,26,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/70">
          01 // SMART PROJECT BRIEF
        </span>
        <span className="rounded bg-[#E4E2DF] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#1A1A1A]/70">
          AUTO-FORMATS TO CHAT
        </span>
      </div>

      <div className="space-y-6">
        {/* Step 1: Starting Option Pills */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5">
            1. How would you like to start?
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {START_PATHS.map((path) => {
              const active = selectedPath === path.id;
              return (
                <button
                  key={path.id}
                  type="button"
                  onClick={() => setSelectedPath(path.id)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                      : "bg-[#E4E2DF] text-[#1A1A1A]/80 border-[#1A1A1A]/10 hover:bg-white"
                  }`}>
                  {path.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Business Niche Pills */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5">
            2. Project Category
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NICHES.map((niche) => {
              const active = selectedNiche === niche.id;
              return (
                <button
                  key={niche.id}
                  type="button"
                  onClick={() => setSelectedNiche(niche.id)}
                  className={`rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-[#F98B1D] text-[#1A1A1A] border-[#F98B1D]"
                      : "bg-[#E4E2DF] text-[#1A1A1A]/80 border-[#1A1A1A]/10 hover:bg-white"
                  }`}>
                  {niche.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Optional Quick Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Kasun Perera"
              className="w-full rounded-xl border border-[#1A1A1A]/12 bg-[#E4E2DF] focus:bg-white focus:border-[#F98B1D] px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
              Brand / FB / Instagram Page Name
            </label>
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g., Aura Clothing LK"
              className="w-full rounded-xl border border-[#1A1A1A]/12 bg-[#E4E2DF] focus:bg-white focus:border-[#F98B1D] px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
            Selected Demo / Concept or Reference Link (Optional)
          </label>
          <input
            type="text"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="e.g., LS Fashion Demo or Instagram reference link"
            className="w-full rounded-xl border border-[#1A1A1A]/12 bg-[#E4E2DF] focus:bg-white focus:border-[#F98B1D] px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#1A1A1A] mb-1.5">
            Project Idea / Key Features Needed (Optional)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us briefly about your products, pages needed, or launch timeline..."
            className="w-full rounded-xl border border-[#1A1A1A]/12 bg-[#E4E2DF] focus:bg-white focus:border-[#F98B1D] px-4 py-3 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/40 focus:outline-none transition-colors resize-none"
          />
        </div>

        {/* Action Dispatch Buttons */}
        <div className="pt-2 space-y-2">
          <a
            href={whatsappBriefUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full inline-flex items-center justify-between rounded-4xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] text-[11px] sm:text-xs uppercase tracking-wider pl-6 pr-1.5 py-2 transition-colors shadow-xs">
            <span className="flex items-center gap-2">
              <FaWhatsapp className="w-4 h-4" />
              <span>SEND BRIEF VIA WHATSAPP</span>
            </span>
            <span className="w-8 h-8 rounded-4xl bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
              <LuChevronsRight className="w-4 h-4" />
            </span>
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
            <button
              type="button"
              onClick={handleTelegramSend}
              className="inline-flex items-center justify-between gap-2 rounded-xl border border-[#1A1A1A]/14 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white py-3 px-4 text-xs font-semibold text-[#1A1A1A] transition-colors cursor-pointer">
              {copiedTg ? (
                <>
                  <LuCheck className="w-4 h-4 text-[#F98B1D]" />
                  <span>Brief Copied — Opening Telegram</span>
                </>
              ) : (
                <>
                  <FaTelegram className="w-4 h-4 text-[#229ED9]" />
                  <span>Copy &amp; Open Telegram</span>
                </>
              )}
            </button>

            <a
              href={mailtoUrl}
              className="inline-flex items-center justify-between gap-2 rounded-xl border border-[#1A1A1A]/14 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white py-3 px-4 text-xs font-semibold text-[#1A1A1A] transition-colors">
              <LuMail className="w-4 h-4 text-[#F98B1D]" />
              <span>Send via Email</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
