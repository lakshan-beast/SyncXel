// import React, { useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowUpRight,
//   HiOutlineSquares2X2,
//   HiOutlineCube,
//   HiOutlineWindow,
//   HiOutlineBookOpen,
//   HiOutlineClipboard,
//   HiCheck,
//   HiSparkles,
// } from "react-icons/hi2";

// const sampleCode = `import { motion } from "framer-motion";

// export function GlowButton({ children }) {
//   return (
//     <motion.button
//       whileHover={{ y: -2 }}
//       className="rounded-xl bg-emerald-400 px-5 py-2.5
//         text-xs font-bold text-[#050507]"
//     >
//       {children}
//     </motion.button>
//   );
// }`;

// const hubLinks = [
//   {
//     title: "Free Components",
//     description: "Download and copy reusable React + Tailwind UI elements.",
//     path: "/components",
//     icon: HiOutlineSquares2X2,
//     highlighted: false,
//     badge: "FREE",
//   },
//   {
//     title: "Pro UI Packs",
//     description: "Production-grade multi-section kits for SaaS & dashboards.",
//     path: "/ui-packs",
//     icon: HiOutlineCube,
//     highlighted: true,
//     badge: "PRO",
//   },
//   {
//     title: "Templates",
//     description: "Complete responsive starter websites ready to launch.",
//     path: "/templates",
//     icon: HiOutlineWindow,
//     highlighted: true,
//     badge: "PRO",
//   },
//   {
//     title: "Docs",
//     description: "Step-by-step setup guides, architecture & deployment tips.",
//     path: "/docs",
//     icon: HiOutlineBookOpen,
//     highlighted: false,
//     badge: "GUIDES",
//   },
// ];

// export default function DeveloperHub() {
//   const [toggleOne, setToggleOne] = useState(true);
//   const [toggleTwo, setToggleTwo] = useState(false);
//   const [activePill, setActivePill] = useState("Motion");
//   const [copied, setCopied] = useState(false);

//   const shouldReduceMotion = useReducedMotion();

//   const handleCopy = () => {
//     navigator.clipboard?.writeText(sampleCode);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1800);
//   };

//   return (
//     <section
//       id="dev-hub"
//       className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#050507] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
//       {/* Subtle Ambient Glow */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute left-1/2 top-16 -z-10 h-[340px] w-[680px] -translate-x-1/2 rounded-full bg-emerald-500/[0.08] blur-[130px]"
//       />

//       <div className="mx-auto max-w-6xl">
//         {/* Centered Header */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
//           <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//             // For Developers
//           </span>

//           <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
//             Developer Hub
//           </h2>

//           <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//             Modern React UI primitives with fluid Framer Motion interactions,
//             clean Tailwind styling, and practical setup guides.
//           </p>
//         </motion.div>

//         {/* Top Interactive Bento Grid (3 Live Cards) */}
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
//           {/* Card 1: Interactive Micro-Controls */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.45 }}
//             className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 sm:p-6 lg:col-span-5">
//             <div className="flex items-center justify-between">
//               <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
//                 Interactive Primitives
//               </span>
//               <span className="rounded-md border border-white/[0.08] bg-[#070709] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
//                 Live State
//               </span>
//             </div>

//             {/* Interactive Controls Demo */}
//             <div className="my-6 space-y-3 rounded-xl border border-white/[0.07] bg-[#070709] p-4">
//               {/* Segmented Pills */}
//               <div className="flex items-center gap-1 rounded-lg border border-white/[0.07] bg-[#0B0B0E] p-1">
//                 {["React", "Tailwind", "Motion"].map((tab) => (
//                   <button
//                     key={tab}
//                     type="button"
//                     onClick={() => setActivePill(tab)}
//                     className={`flex-1 rounded-md py-1.5 font-mono text-[11px] font-semibold transition-colors ${
//                       activePill === tab
//                         ? "bg-emerald-400 text-[#050507]"
//                         : "text-zinc-400 hover:text-white"
//                     }`}>
//                     {tab}
//                   </button>
//                 ))}
//               </div>

//               {/* Switch Row 1 */}
//               <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0B0B0E] px-3.5 py-2.5">
//                 <span className="text-xs font-medium text-zinc-300">
//                   Ambient Glow Engine
//                 </span>
//                 <button
//                   type="button"
//                   onClick={() => setToggleOne(!toggleOne)}
//                   aria-label="Toggle ambient glow"
//                   className={`relative h-6 w-11 rounded-full border transition-colors ${
//                     toggleOne
//                       ? "border-emerald-400/50 bg-emerald-500/20"
//                       : "border-white/10 bg-zinc-900"
//                   }`}>
//                   <motion.span
//                     animate={{ x: toggleOne ? 20 : 2 }}
//                     transition={{ type: "spring", stiffness: 500, damping: 30 }}
//                     className={`block h-4 w-4 rounded-full ${
//                       toggleOne
//                         ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
//                         : "bg-zinc-500"
//                     }`}
//                   />
//                 </button>
//               </div>

//               {/* Switch Row 2 */}
//               <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0B0B0E] px-3.5 py-2.5">
//                 <span className="text-xs font-medium text-zinc-300">
//                   Reduced Motion Safe
//                 </span>
//                 <button
//                   type="button"
//                   onClick={() => setToggleTwo(!toggleTwo)}
//                   aria-label="Toggle reduced motion"
//                   className={`relative h-6 w-11 rounded-full border transition-colors ${
//                     toggleTwo
//                       ? "border-emerald-400/50 bg-emerald-500/20"
//                       : "border-white/10 bg-zinc-900"
//                   }`}>
//                   <motion.span
//                     animate={{ x: toggleTwo ? 20 : 2 }}
//                     transition={{ type: "spring", stiffness: 500, damping: 30 }}
//                     className={`block h-4 w-4 rounded-full ${
//                       toggleTwo
//                         ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
//                         : "bg-zinc-500"
//                     }`}
//                   />
//                 </button>
//               </div>
//             </div>

//             <p className="text-xs leading-relaxed text-[#A1A1AA]">
//               Accessible, zero-bloat UI controls engineered for instant drop-in
//               integration.
//             </p>
//           </motion.div>

//           {/* Card 2: Architecture & Performance Visualizer */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.45, delay: 0.08 }}
//             className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 sm:p-6 lg:col-span-3">
//             <div>
//               <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
//                 Zero Bloat
//               </span>
//               <h3 className="mt-2 font-heading text-lg font-bold text-[#FAFAFA]">
//                 60fps Motion
//               </h3>
//             </div>

//             {/* Animated Bars */}
//             <div className="my-6 rounded-xl border border-white/[0.07] bg-[#070709] p-4">
//               <div className="flex h-24 items-end gap-1.5">
//                 {[38, 62, 50, 78, 66, 92, 84, 100].map((val, idx) => (
//                   <motion.div
//                     key={idx}
//                     initial={{ height: 0 }}
//                     whileInView={{ height: `${val}%` }}
//                     viewport={{ once: true }}
//                     transition={{ delay: idx * 0.05, duration: 0.45 }}
//                     className={`flex-1 rounded-t-sm ${
//                       idx >= 5
//                         ? "bg-gradient-to-t from-emerald-500/40 to-emerald-400"
//                         : "bg-white/10"
//                     }`}
//                   />
//                 ))}
//               </div>
//               <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2 font-mono text-[10px]">
//                 <span className="text-zinc-500">Tailwind v4</span>
//                 <span className="text-emerald-400">Copy &amp; Paste</span>
//               </div>
//             </div>

//             <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
//               <HiSparkles className="h-3.5 w-3.5 text-emerald-400" />
//               <span>Modular JSX &amp; TSX ready</span>
//             </div>
//           </motion.div>

//           {/* Card 3: Clean Copy-Paste Code Card */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.45, delay: 0.14 }}
//             className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 sm:p-6 lg:col-span-4">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-1.5">
//                 <span className="h-2 w-2 rounded-full bg-zinc-700" />
//                 <span className="h-2 w-2 rounded-full bg-zinc-700" />
//                 <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 <span className="ml-1.5 font-mono text-[11px] text-zinc-400">
//                   GlowButton.jsx
//                 </span>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCopy}
//                 className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#070709] px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300">
//                 {copied ? (
//                   <>
//                     <HiCheck className="h-3 w-3 text-emerald-400" />
//                     Copied
//                   </>
//                 ) : (
//                   <>
//                     <HiOutlineClipboard className="h-3 w-3 text-emerald-400" />
//                     Copy
//                   </>
//                 )}
//               </button>
//             </div>

//             <div className="my-4 overflow-hidden rounded-xl border border-white/[0.07] bg-[#070709] p-3.5">
//               <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-emerald-200/90">
//                 <code>{sampleCode}</code>
//               </pre>
//             </div>

//             <p className="text-xs leading-relaxed text-[#A1A1AA]">
//               Clean, readable component code with zero unnecessary dependencies.
//             </p>
//           </motion.div>
//         </div>

//         {/* Bottom 4 Quick-Action Navigation Cards */}
//         <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {hubLinks.map((item, index) => {
//             const Icon = item.icon;
//             return (
//               <motion.div
//                 key={item.title}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.4, delay: index * 0.06 }}>
//                 <Link
//                   to={item.path}
//                   className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
//                     item.highlighted
//                       ? "border-emerald-500/35 bg-gradient-to-b from-emerald-500/[0.13] via-[#0B0F0D] to-[#0B0B0E] shadow-[0_0_40px_-18px_rgba(16,185,129,0.4)] hover:border-emerald-400/60"
//                       : "border-white/[0.08] bg-[#0B0B0E] hover:border-emerald-500/35 hover:bg-[#0F0F14]"
//                   }`}>
//                   {item.highlighted && (
//                     <div
//                       aria-hidden="true"
//                       className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
//                     />
//                   )}

//                   <div>
//                     <div className="flex items-center justify-between">
//                       <div
//                         className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
//                           item.highlighted
//                             ? "border-emerald-400/35 bg-emerald-400/15 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-[#050507]"
//                             : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-[#050507]"
//                         }`}>
//                         <Icon className="h-5 w-5" />
//                       </div>

//                       <span
//                         className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
//                           item.highlighted
//                             ? "border-emerald-400/35 bg-emerald-400/15 text-emerald-300"
//                             : "border-white/10 bg-white/[0.04] text-zinc-400"
//                         }`}>
//                         {item.badge}
//                       </span>
//                     </div>

//                     <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-[#FAFAFA]">
//                       {item.title}
//                     </h3>

//                     <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
//                       {item.description}
//                     </p>
//                   </div>

//                   <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 transition-colors group-hover:text-emerald-300">
//                     <span>Learn more</span>
//                     <HiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                   </div>
//                 </Link>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuCode,
  LuPackage,
  LuLayoutTemplate,
  LuBookOpen,
} from "react-icons/lu";
import GitHubStarButton from "../../common/GitHubStarButton";

const DEVHUB_MODULES = [
  {
    index: "01",
    title: "Free Components Vault",
    badge: "100+ FREE",
    description:
      "Copy-paste React, Tailwind CSS, and Framer Motion buttons, loaders, cards, toggles, and inputs ready for production.",
    path: "/components",
    cta: "Browse Free UI",
    icon: LuCode,
  },
  {
    index: "02",
    title: "Pro UI Section Packs",
    badge: "8 PACKS",
    description:
      "Complete architectural section packs—Navbars, Heroes, Auth, Pricing, Testimonials, and Footers—available via Lemon Squeezy.",
    path: "/ui-packs",
    cta: "Explore UI Packs",
    icon: LuPackage,
  },
  {
    index: "03",
    title: "Website Templates",
    badge: "REACT + VITE",
    description:
      "Full multi-page SaaS, portfolio, and e-commerce starter templates structured for rapid client delivery.",
    path: "/templates",
    cta: "View Templates",
    icon: LuLayoutTemplate,
  },
  {
    index: "04",
    title: "Engineering Docs",
    badge: "COMING SOON",
    description:
      "Setup guides, Tailwind CSS v4 architecture patterns, and deployment checklists for React developers.",
    path: "/docs",
    cta: "Preview Docs",
    icon: LuBookOpen,
  },
];

export default function DeveloperHub() {
  return (
    <section
      id="dev-hub"
      className="relative w-full bg-[#DCD9D3] text-[#1A1A1A] border-t border-[#1A1A1A]/12 py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header + Live GitHub Star Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
                ( 3 / 5 )
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#F98B1D] text-[#1A1A1A]">
                FOR DEVELOPERS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.08]">
              SYNCXEL DEVHUB
              <span className="block pl-4 sm:pl-10 text-[#1A1A1A]/75">
                SHIP INTERFACES FASTER.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
              Modular React &amp; Tailwind building blocks extracted from real
              client production systems.
            </p>
            <GitHubStarButton className="h-11 shrink-0 self-start sm:self-auto" />
          </div>
        </div>

        {/* 4 Modular Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-2 sm:gap4 max-w-7xl mx-auto">
          {DEVHUB_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}>
                <Link
                  to={mod.path}
                  className="group h-full rounded-2xl border-2 border-[#1A1A1A]/12 bg-[#F3F1ED] hover:bg-white hover:border-[#F98B1D]/30 p-8 flex flex-col justify-between transition-all duration-200 shadow-[0_2px_10px_rgba(26,26,26,0.1)]">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F98B1D] transition-transform duration-200 group-hover:scale-105">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="font-mono text-xs font-bold text-[#1A1A1A]/50">
                          MODULE // {mod.index}
                        </span>
                      </div>

                      <span
                        className={`rounded-lg px-3.5 py-1 font-mono text-[9px] uppercase tracking-wider ${
                          mod.badge === "COMING SOON"
                            ? "bg-[#E4E2DF] text-[#1A1A1A]/70"
                            : "bg-[#F98B1D]/20 text-[#1A1A1A]"
                        }`}>
                        {mod.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#1A1A1A]">
                      {mod.title}
                    </h3>

                    <p className="mt-2.5 px-3 text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-[#1A1A1A]/8 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">
                    <span>{mod.cta}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E4E2DF] group-hover:bg-[#1A1A1A] group-hover:text-[#F98B1D] transition-colors">
                      <LuArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
