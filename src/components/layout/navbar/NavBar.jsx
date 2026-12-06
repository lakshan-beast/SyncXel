import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuChevronsLeft,
  LuChevronsRight,
  LuX,
  LuArrowUpRight,
  LuLayoutGrid,
  LuBriefcase,
  LuLayers,
  //   LuCode,
  LuPackage,
  LuLayoutTemplate,
  LuBookOpen,
  LuSend,
} from "react-icons/lu";

import { LuCode } from "react-icons/lu";
import { FaWhatsapp, FaTelegram } from "react-icons/fa6";
import { STUDIO_CONFIG, getWhatsAppLink } from "../../../data/siteData";

// import GitHubStarButton from "../../common/GitHubStarButton";

const STUDIO_LINKS = [
  { label: "Home", path: "/", icon: LuLayoutGrid },
  { label: "Services & Options", path: "/services", icon: LuBriefcase },
  { label: "Work & Live Demos", path: "/projects", icon: LuLayers },
  { label: "Contact & Quote", path: "/contact", icon: LuSend },
];

const DEVHUB_LINKS = [
  {
    label: "Free Components",
    path: "/components",
    badge: "100+ FREE",
    icon: LuCode,
  },
  {
    label: "Pro UI Packs",
    path: "/ui-packs",
    badge: "8 PACKS",
    icon: LuPackage,
  },
  {
    label: "Website Templates",
    path: "/templates",
    badge: "REACT",
    icon: LuLayoutTemplate,
  },
  {
    label: "Documentation",
    path: "/docs",
    badge: "SOON",
    icon: LuBookOpen,
  },
];

const QUICK_BAR_LINKS = [
  { label: "Services", path: "/services" },
  { label: "Work", path: "/projects" },
  { label: "Free UI", path: "/components" },
  { label: "UI Packs", path: "/ui-packs" },
  { label: "Templates", path: "/templates" },
];

const NavBar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickNavOpen, setQuickNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Route මාරු වෙද්දී drawer එක auto close වෙන්න
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Scroll කරද්දී subtle backdrop polish එකක් එන්න
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer open වුණාම background scroll lock කරන්න
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const whatsappUrl = getWhatsAppLink(
    "Hi Syncxel Studio! I'd like to discuss a website or UI project.",
  );

  // Telegram number හෝ username දෙකටම වැඩ කරන link helper එක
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
    <>
      {/* TOP ARCHITECTURAL HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "py-3.5 bg-[#E4E2DF]/85 backdrop-blur-md border-b border-[#1A1A1A]/8"
            : "py-6 sm:py-7 bg-transparent"
        }`}>
        <div className="max-w-full mx-auto px-5 sm:px-10 lg:px-14 flex items-start justify-between">
          {/* TOP-LEFT: Syncxel Dual-Block Brand Lockup */}
          {/* <div className="flex gap-3 "> */}
            {/* <div className="flex gap-2"> */}
              <Link
                to="/"
                className="group inline-flex items-center gap-3 select-none focus:outline-none"
                aria-label="Syncxel Studio Home">
                {/* Interlocking Dual-Block Diamond Mark */}
                <div className="w-12 h-12 sm:w-12 sm:h-12 rounded-xl bg-[#ECEAE7] border border-[#1A1A1A]/10 flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
                  <svg
                    viewBox="0 0 44 30"
                    className="w-6 h-4.5"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    {/* Left Charcoal Diamond */}
                    <path
                      d="M15 3L27 15L15 27L3 15L15 3Z"
                      stroke="#1A1A1A"
                      strokeWidth="4.2"
                    />
                    {/* Right Tangerine Diamond */}
                    <path
                      d="M29 3L41 15L29 27L17 15L29 3Z"
                      stroke="#F98B1D"
                      strokeWidth="4.2"
                    />
                    {/* Interlock Overlap Cut */}
                    <path d="M21 9L27 15" stroke="#1A1A1A" strokeWidth="4.4" />
                  </svg>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-mono sm:text-xl font-bold tracking-tight text-[#1A1A1A] ">
                    Syncxel
                  </span>
                  <span className="font-pixel text-[10px] tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#E4E2DF]">
                    STUDIO
                  </span>
                </div>
              </Link>
            {/* </div> */}

            {/* <GitHubStarButton className="h-11 shrink-0 self-start sm:self-auto" /> */}
          {/* </div> */}

          {/* TOP-RIGHT: Reference-Exact Stacked Control Dock + Expandable Quick Pill */}
          <div className="flex items-start gap-2.5">
            {/* Live GitHub Stars Pill */}

            {/* Expandable Desktop Quick-Nav Pill (Triggered by bottom « button) */}
            <AnimatePresence>
              {quickNavOpen && (
                <motion.nav
                  initial={{ opacity: 0, x: 16, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 16, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  aria-label="Quick Navigation"
                  className="hidden md:flex items-center gap-1 bg-[#ECEAE7]/95 backdrop-blur-md border border-[#1A1A1A]/12 rounded-xl p-1.5 shadow-sm">
                  {QUICK_BAR_LINKS.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `px-3.5 py-2 rounded-lg text-xs font-semibold tracking-tight transition-colors ${
                          isActive
                            ? "bg-[#1A1A1A] text-white"
                            : "text-[#1A1A1A]/80 hover:bg-[#D8D5CF] hover:text-[#1A1A1A]"
                        }`
                      }>
                      {item.label}
                    </NavLink>
                  ))}
                  <Link
                    to="/contact"
                    className="ml-1 px-3.5 py-2 rounded-lg bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[10px] uppercase tracking-wider transition-colors">
                    QUOTE
                  </Link>
                </motion.nav>
              )}
            </AnimatePresence>

            {/* Stacked Vertical Square Dock ([=] Charcoal Top + [«] Stone Bottom) */}
            <div className="flex flex-col rounded-xl overflow-hidden shadow-sm border border-[#1A1A1A]/10">
              {/* Top Square: Menu Drawer Trigger (=) */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open Studio Menu"
                className="w-11 h-11 sm:w-12 sm:h-12 bg-[#1A1A1A] hover:bg-[#2C2C2C] text-white flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer">
                <span className="w-4 h-[1.8px] bg-white rounded-full" />
                <span className="w-4 h-[1.8px] bg-white rounded-full" />
              </button>

              {/* Bottom Square: Quick Bar Toggle (« / ») */}
              <button
                type="button"
                onClick={() => {
                  // Mobile වලදී කෙලින්ම drawer එක open වෙනවා; Desktop වලදී quick pill bar එක toggle වෙනවා
                  if (window.innerWidth < 768) {
                    setDrawerOpen(true);
                  } else {
                    setQuickNavOpen((prev) => !prev);
                  }
                }}
                aria-label="Toggle Quick Links"
                title={quickNavOpen ? "Collapse Quick Bar" : "Expand Quick Bar"}
                className="w-11 h-11 sm:w-12 sm:h-12 bg-[#D3D0CA] hover:bg-[#C6C2BB] text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer border-t border-[#1A1A1A]/8">
                {quickNavOpen ? (
                  <LuChevronsRight className="w-4 h-4" />
                ) : (
                  <LuChevronsLeft className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* FULL SLIDE-OUT ARCHITECTURAL DRAWER */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-[#1A1A1A]/45 backdrop-blur-xs"
            />

            {/* Right Slide-Out Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Main Navigation Drawer"
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[420px] bg-[#E4E2DF] text-[#1A1A1A] border-l border-[#1A1A1A]/12 shadow-2xl flex flex-col justify-between overflow-y-auto">
              {/* Drawer Top Header */}
              <div className="p-6 sm:p-7 border-b border-[#1A1A1A]/10 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#1A1A1A]/60 block">
                    NAVIGATION // DIRECTORY
                  </span>
                  <span className="text-base font-bold tracking-tight text-[#1A1A1A]">
                    Syncxel Studio
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close Menu"
                  className="w-10 h-10 rounded-xl bg-[#1A1A1A] hover:bg-[#F98B1D] text-white hover:text-[#1A1A1A] flex items-center justify-center transition-colors cursor-pointer">
                  <LuX className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Links Body */}
              <div className="p-6 sm:p-7 space-y-7 flex-1">
                {/* SECTION 01: Business Studio */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-[#1A1A1A]/65">
                      01 // CUSTOM WEB STUDIO
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#F98B1D]" />
                  </div>

                  <ul className="space-y-1.5">
                    {STUDIO_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.path}>
                          <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                              `group flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all ${
                                isActive
                                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                                  : "bg-[#ECEAE7] hover:bg-white text-[#1A1A1A] border-[#1A1A1A]/8"
                              }`
                            }>
                            <span className="flex items-center gap-3 text-sm font-semibold">
                              <Icon className="w-4 h-4 text-[#F98B1D]" />
                              {item.label}
                            </span>
                            <LuArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* SECTION 02: Developer Hub */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] tracking-wider uppercase text-[#1A1A1A]/65">
                      02 // DEVELOPER HUB
                    </span>
                    <span className="font-mono text-[10px] text-[#1A1A1A]/60">
                      REACT + TAILWIND
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {DEVHUB_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.path}>
                          <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                              `group flex items-center justify-between px-3.5 py-3 rounded-xl border transition-all ${
                                isActive
                                  ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                                  : "bg-[#ECEAE7] hover:bg-white text-[#1A1A1A] border-[#1A1A1A]/8"
                              }`
                            }>
                            <span className="flex items-center gap-3 text-sm font-semibold">
                              <Icon className="w-4 h-4 text-[#F98B1D]" />
                              {item.label}
                            </span>

                            <span
                              className={`font-pixel text-[9px] px-2 py-0.5 rounded ${
                                item.badge === "SOON"
                                  ? "bg-[#D3D0CA] text-[#1A1A1A]/75"
                                  : "bg-[#F98B1D]/20 text-[#1A1A1A]"
                              }`}>
                              {item.badge}
                            </span>
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Drawer Footer: Direct WhatsApp & Telegram Channels */}
              <div className="p-6 sm:p-7 bg-[#c4bdb1] border-t border-[#1A1A1A]/10 space-y-3 rounded-t-2xl">
                <p className="text-xs text-[#1A1A1A]/75 font-medium">
                  Start a project or request a custom storefront demo:
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#2E2E2E] text-white text-xs font-semibold py-3 px-3 rounded-xl transition-colors">
                    <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#ECEAE7] hover:bg-white text-[#1A1A1A] border border-[#1A1A1A]/12 text-xs font-semibold py-3 px-3 rounded-xl transition-colors">
                    <FaTelegram className="w-4 h-4 text-[#229ED9]" />
                    <span>Telegram</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
