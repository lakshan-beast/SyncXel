// import React, { useMemo, useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowUpRight,
//   HiArrowRight,
//   HiOutlineSparkles,
//   HiOutlineDevicePhoneMobile,
//   HiOutlineComputerDesktop,
// } from "react-icons/hi2";
// import { projects } from "../../../data/projectsData";

// const showcaseIds = ["vesper-perfume", "dream-track", "unseen-tapro"];

// export default function AgencyHub() {
//   const shouldReduceMotion = useReducedMotion();

//   const showcaseProjects = useMemo(() => {
//     const all = Array.isArray(projects) ? projects : [];
//     const selected = showcaseIds
//       .map((id) => all.find((p) => p.id === id))
//       .filter(Boolean);
//     return selected.length > 0 ? selected : all.slice(0, 3);
//   }, []);

//   const [activeIndex, setActiveIndex] = useState(0);
//   const currentProject = showcaseProjects[activeIndex] || showcaseProjects[0];

//   return (
//     <section
//       id="agency-hub"
//       className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#050507] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
//       {/* Subtle Ambient Glow */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[380px] w-[480px] rounded-full bg-emerald-500/[0.09] blur-[140px]"
//       />

//       <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
//         {/* Left Column: Agency Copy, Project Switcher & 3 Business Action Paths */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.55 }}
//           className="lg:col-span-5">
//           <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//             // For Businesses &amp; Founders
//           </span>

//           <h2 className="mt-3 font-heading text-3xl font-bold leading-[1.06] tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
//             Selected{" "}
//             <span className="block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//               Studio Work.
//             </span>
//           </h2>

//           <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
//             Bespoke brand websites, luxury e-commerce platforms, and custom
//             React web applications engineered for speed and conversion.
//           </p>

//           {/* Interactive Project Switcher Pills */}
//           {showcaseProjects.length > 0 && (
//             <div className="mt-6">
//               <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
//                 Preview Showcase
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {showcaseProjects.map((proj, idx) => {
//                   const isActive = idx === activeIndex;
//                   return (
//                     <button
//                       key={proj.id}
//                       type="button"
//                       onClick={() => setActiveIndex(idx)}
//                       className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
//                         isActive
//                           ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]"
//                           : "border-white/[0.08] bg-[#0B0B0E] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
//                       }`}>
//                       {proj.title}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//           )}

//           {/* 3 Clear Agency Navigation Buttons */}
//           <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
//             <Link
//               to="/projects"
//               className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 text-xs font-bold text-[#050507] shadow-[0_0_28px_-5px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300">
//               View All Projects
//               <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>

//             <Link
//               to="/services"
//               className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] px-5 text-xs font-semibold text-[#FAFAFA] transition-all duration-200 hover:border-emerald-500/40 hover:bg-[#101016]">
//               Our Services
//               <HiArrowRight className="h-3.5 w-3.5 text-emerald-400 transition-transform group-hover:translate-x-0.5" />
//             </Link>

//             <Link
//               to="/contact"
//               className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0E] px-5 text-xs font-semibold text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300">
//               Contact Us
//             </Link>
//           </div>
//         </motion.div>

//         {/* Right Column: Desktop Browser + Floating Mobile Device Mockup */}
//         <div className="relative lg:col-span-7">
//           {currentProject && (
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={currentProject.id}
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -12 }}
//                 transition={{ duration: 0.3 }}
//                 className="relative pb-6 sm:pb-8 sm:pl-10">
//                 {/* Desktop Browser Frame */}
//                 <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B0B0E] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]">
//                   {/* Top Specular Highlight */}
//                   <div
//                     aria-hidden="true"
//                     className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
//                   />

//                   {/* Browser Chrome */}
//                   <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#08080B] px-4 py-3">
//                     <div className="flex items-center gap-1.5">
//                       <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
//                       <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
//                       <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
//                     </div>

//                     <div className="flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-3 py-1 font-mono text-[10px] text-zinc-400">
//                       <HiOutlineComputerDesktop className="h-3 w-3 text-emerald-400" />
//                       <span>
//                         {currentProject.title
//                           .toLowerCase()
//                           .replace(/\s+/g, "-")}
//                         .syncxel
//                       </span>
//                     </div>

//                     <span className="font-mono text-[10px] text-emerald-400">
//                       {currentProject.category === "Concept Projects"
//                         ? "CONCEPT"
//                         : "LIVE BUILD"}
//                     </span>
//                   </div>

//                   {/* Desktop Viewport Preview */}
//                   <div className="relative p-5 sm:p-7">
//                     <div
//                       aria-hidden="true"
//                       className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:28px_28px]"
//                     />

//                     <div className="relative rounded-xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.11] via-[#0D100F] to-[#08080B] p-5">
//                       <div className="flex flex-wrap items-center justify-between gap-2">
//                         <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
//                           <HiOutlineSparkles className="h-3 w-3" />
//                           {currentProject.subtitle}
//                         </span>

//                         {currentProject.liveUrl ? (
//                           <a
//                             href={currentProject.liveUrl}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400 hover:text-emerald-300">
//                             Launch Live
//                             <HiArrowUpRight className="h-3.5 w-3.5" />
//                           </a>
//                         ) : currentProject.caseStudy ? (
//                           <Link
//                             to={`/projects/${currentProject.id}`}
//                             className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400 hover:text-emerald-300">
//                             Case Study
//                             <HiArrowUpRight className="h-3.5 w-3.5" />
//                           </Link>
//                         ) : (
//                           <Link
//                             to="/projects"
//                             className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400 hover:text-emerald-300">
//                             Details
//                             <HiArrowUpRight className="h-3.5 w-3.5" />
//                           </Link>
//                         )}
//                       </div>

//                       <h3 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
//                         {currentProject.title}
//                       </h3>

//                       <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
//                         {currentProject.description}
//                       </p>

//                       {/* Stack Pills */}
//                       <div className="mt-5 flex flex-wrap gap-1.5">
//                         {currentProject.stack.map((tech) => (
//                           <span
//                             key={tech}
//                             className="rounded-lg border border-white/[0.08] bg-[#070709]/90 px-2.5 py-1 font-mono text-[10px] text-zinc-300">
//                             {tech}
//                           </span>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Bottom Mini Feature Tiles */}
//                     <div className="relative mt-3.5 grid grid-cols-3 gap-2.5 sm:pl-36">
//                       {["Responsive UI", "Motion Polish", "Fast Load"].map(
//                         (tag) => (
//                           <div
//                             key={tag}
//                             className="rounded-xl border border-white/[0.07] bg-[#08080B] px-3 py-2.5 text-center font-mono text-[10px] text-zinc-400">
//                             {tag}
//                           </div>
//                         ),
//                       )}
//                     </div>
//                   </div>
//                 </div>

//                 {/* Floating Mobile Phone Mockup Frame */}
//                 <div className="mt-4 w-full rounded-[24px] border-2 border-zinc-800 bg-[#08080B] p-3 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.95)] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[215px]">
//                   <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-zinc-800" />
//                   <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-b from-emerald-500/15 via-[#0B0B0E] to-[#070709] p-3.5">
//                     <div className="flex items-center justify-between">
//                       <span className="font-mono text-[8px] uppercase tracking-wider text-emerald-300">
//                         Mobile Ready
//                       </span>
//                       <HiOutlineDevicePhoneMobile className="h-3.5 w-3.5 text-emerald-400" />
//                     </div>

//                     <p className="mt-1.5 font-heading text-sm font-bold text-white">
//                       {currentProject.title}
//                     </p>
//                     <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-zinc-400">
//                       {currentProject.subtitle}
//                     </p>

//                     <div className="mt-3 grid grid-cols-2 gap-1.5">
//                       <div className="h-9 rounded-lg border border-white/[0.08] bg-[#0B0B0E]" />
//                       <div className="h-9 rounded-lg border border-emerald-500/25 bg-emerald-500/10" />
//                     </div>

//                     <Link
//                       to="/projects"
//                       className="mt-2.5 block rounded-lg bg-emerald-400 py-1.5 text-center text-[10px] font-bold text-[#050507] transition hover:bg-emerald-300">
//                       Explore Work
//                     </Link>
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatePresence>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuChevronsRight,
  LuArrowUpRight,
  LuCheck,
  LuClock,
} from "react-icons/lu";
import { ENGAGEMENT_OPTIONS, getWhatsAppLink } from "../../../data/siteData";

export default function AgencyHub() {
  return (
    <section
      id="business-hub"
      className="relative w-full bg-[#E4E2DF] text-[#1A1A1A] border-t border-[#1A1A1A]/10 py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
                ( 2 / 5 )
              </span>
              <span className="font-pixel text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#1A1A1A] text-[#F98B1D]">
                CLIENT ENGAGEMENT
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.08]">
              THREE WAYS TO LAUNCH
              <span className="block pl-4 sm:pl-10 text-[#1A1A1A]/80">
                YOUR NEXT WEBSITE.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            Whether you already have a custom brand vision or want to test a
            launch-ready fashion &amp; D2C storefront demo first, choose the
            workflow that fits your business.
          </p>
        </div>

        {/* 3 Engagement Option Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ENGAGEMENT_OPTIONS.map((option, idx) => {
            const isPrimary = idx === 0;
            const actionHref = option.whatsappMsg
              ? getWhatsAppLink(option.whatsappMsg)
              : option.route || "/services";

            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-3xl border p-8 flex flex-col justify-between transition-all duration-200 ${
                  isPrimary
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-lg"
                    : "bg-[#F3F1ED] text-[#1A1A1A] border-[#1A1A1A]/12 hover:border-[#F98B1D]/50 shadow-[0_2px_10px_rgba(26,26,26,0.03)]"
                }`}>
                <div>
                  {/* Top Step & Badge Row */}
                  <div className="flex items-center justify-between gap-2 mb-8">
                    <span
                      className={`font-pixel text-[10px] tracking-wider uppercase ${
                        isPrimary ? "text-[#F98B1D]" : "text-[#1A1A1A]/65"
                      }`}>
                      {option.step}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                        isPrimary
                          ? "bg-white/10 text-white"
                          : "bg-[#E4E2DF] text-[#1A1A1A]"
                      }`}>
                      <LuClock className="w-3 h-3 text-[#F98B1D]" />
                      {option.timeline}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                    {option.title}
                  </h3>

                  <p
                    className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                      isPrimary ? "text-[#E4E2DF]/80" : "text-[#1A1A1A]/75"
                    }`}>
                    {option.description}
                  </p>

                  {/* Bullet Highlights */}
                  <ul
                    className={`mt-6 pt-5 border-t space-y-2.5 ${
                      isPrimary ? "border-white/12" : "border-[#1A1A1A]/10"
                    }`}>
                    {option.highlights.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs font-medium">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                            isPrimary
                              ? "bg-[#F98B1D] text-[#1A1A1A]"
                              : "bg-[#1A1A1A] text-[#F98B1D]"
                          }`}>
                          <LuCheck className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span
                          className={
                            isPrimary ? "text-white/90" : "text-[#1A1A1A]/85"
                          }>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 pt-4">
                  {option.whatsappMsg ? (
                    <a
                      href={actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full inline-flex items-center justify-between rounded-3xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[11px] uppercase tracking-wider pl-6 pr-1.5 py-1.5 transition-colors duration-150">
                      <span>{option.ctaText}</span>
                      <span className="w-8 h-8 rounded-3xl bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
                        <LuChevronsRight className="w-4 h-4" />
                      </span>
                    </a>
                  ) : (
                    <Link
                      to={actionHref}
                      className="group w-full inline-flex items-center justify-between rounded-3xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] text-[11px] uppercase tracking-wider px-6 py-3 transition-colors duration-150">
                      <span>{option.ctaText}</span>
                      <LuArrowUpRight className="w-4 h-4 text-[#F98B1D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
