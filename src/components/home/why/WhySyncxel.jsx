// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiOutlineBolt,
//   HiOutlineCodeBracket,
//   HiOutlineSparkles,
//   HiArrowUpRight,
// } from "react-icons/hi2";

// const trustPillars = [
//   {
//     icon: HiOutlineBolt,
//     title: "Fast Delivery",
//     description:
//       "Focused sprints from concept to production launch without bloated agency delays.",
//   },
//   {
//     icon: HiOutlineCodeBracket,
//     title: "Clean React Code",
//     description:
//       "Modular React, TypeScript, and Tailwind CSS architecture built for scale and maintainability.",
//   },
//   {
//     icon: HiOutlineSparkles,
//     title: "Modern Motion UI",
//     description:
//       "Smooth 60fps Framer Motion interactions and high-craft dark interfaces that elevate brand trust.",
//   },
// ];

// export default function WhySyncxel() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section
//       id="why-syncxel"
//       className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#050507] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
//       <div className="mx-auto max-w-6xl">
//         {/* Centered Header */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
//           <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//             // The Studio Standard
//           </span>

//           <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
//             Why Syncxel Studio
//           </h2>

//           <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//             Combining sharp UI engineering with founder-led execution for
//             developers and ambitious brands.
//           </p>
//         </motion.div>

//         {/* 4-Card Bento Trust Row */}
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
//           {/* Card 1: Studio & Founder Highlight */}
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.45 }}
//             className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/[0.11] via-[#0B0F0D] to-[#0B0B0E] p-6">
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
//             />

//             <div>
//               <div className="flex items-center gap-3">
//                 <img
//                   src="/hero.jpg"
//                   alt="Lakshan Sandeepa"
//                   loading="lazy"
//                   className="h-11 w-11 rounded-xl border border-emerald-400/30 object-cover"
//                 />
//                 <div>
//                   <p className="font-heading text-sm font-bold text-[#FAFAFA]">
//                     Lakshan Sandeepa
//                   </p>
//                   <p className="font-mono text-[10px] text-emerald-400">
//                     Founder &amp; Lead Dev
//                   </p>
//                 </div>
//               </div>

//               <h3 className="mt-5 font-heading text-lg font-bold text-[#FAFAFA]">
//                 Studio &amp; Founder
//               </h3>

//               <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
//                 Direct collaboration from Sri Lanka with global startups,
//                 founders, and frontend teams.
//               </p>
//             </div>

//             <Link
//               to="/contact#team-section"
//               className="group mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300">
//               <span>Meet the Founder</span>
//               <HiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </motion.div>

//           {/* Cards 2–4: 3 Core Trust Pillars */}
//           {trustPillars.map((pillar, index) => {
//             const Icon = pillar.icon;
//             return (
//               <motion.article
//                 key={pillar.title}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: (index + 1) * 0.07 }}
//                 className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:bg-[#0F0F14]">
//                 <div>
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-400 group-hover:text-[#050507]">
//                     <Icon className="h-5 w-5" />
//                   </div>

//                   <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-[#FAFAFA]">
//                     {pillar.title}
//                   </h3>

//                   <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
//                     {pillar.description}
//                   </p>
//                 </div>

//                 <span className="mt-6 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
//                   0{index + 1} // SYNCXEL STUDIO
//                 </span>
//               </motion.article>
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
  LuChevronsRight,
  LuArrowUpRight,
  LuSmartphone,
  LuZap,
  LuLock,
  LuShieldCheck,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";

const STUDIO_PILLARS = [
  {
    code: "01",
    title: "Mobile-First Conversion UX",
    description:
      "Designed for social media traffic—customers pick colors, sizes, and send structured orders to WhatsApp in seconds.",
    icon: LuSmartphone,
  },
  {
    code: "02",
    title: "Clean, Lag-Free Architecture",
    description:
      "Built with modular React, Vite, and Tailwind CSS so pages load fast even on mobile connections.",
    icon: LuZap,
  },
  {
    code: "03",
    title: "100% Client Account Ownership",
    description:
      "Deployed on your own Vercel, Supabase, and domain accounts with full handover and a short video walkthrough.",
    icon: LuLock,
  },
  {
    code: "04",
    title: "Transparent Sprint Delivery",
    description:
      "Clear 7–14 day solo sprint milestones, structured revision rounds, and 14–30 days of free post-launch bug-fix support.",
    icon: LuShieldCheck,
  },
];

export default function WhySyncxel() {
  return (
    <section
      id="why-syncxel"
      className="relative w-full bg-[#E4E2DF] text-[#1A1A1A] border-t border-[#1A1A1A]/10 py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto space-y-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
                ( 4 / 5 )
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#1A1A1A] text-white">
                SHOWCASE &amp; STANDARDS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.08]">
              BUILT FOR REAL
              <span className="block pl-4 sm:pl-10 text-[#F98B1D]">
                BUSINESS RESULTS.
              </span>
            </h2>
          </div>

          <Link
            to="/projects"
            className="group inline-flex items-center justify-between gap-4 self-start lg:self-auto rounded-4xl border border-[#1A1A1A]/15 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-6 py-4 font-mono text-[10px] uppercase tracking-wider transition-colors w-full sm:w-fit">
            <span>VIEW ALL WORK &amp; DEMOS</span>
            <LuArrowUpRight className="w-4 h-4 text-[#F98B1D]" />
          </Link>
        </div>

        {/* FEATURED DEMO SPOTLIGHT CARD (LS Fashion) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-6 sm:p-9 lg:p-10 shadow-[0_2px_12px_rgba(26,26,26,0.04)] max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#F98B1D]">
                  FEATURED LIVE DEMO
                </span>
                <span className="rounded-lg bg-[#E4E2DF] px-2.5 py-1 font-mono text-[10px] font-bold text-[#1A1A1A]">
                  FASHION &amp; APPAREL E-COMMERCE
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
                LS Fashion — Modern Clothing Storefront
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75 max-w-2xl">
                A complete fashion retail storefront featuring product code
                search, color swatch switching, size guides, seasonal hero
                campaigns, and a localized Cash-on-Delivery / Bank Transfer
                checkout that sends structured orders straight to WhatsApp.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "React + Vite",
                  "Tailwind CSS",
                  "WhatsApp Order Flow",
                  "Color & Size Variants",
                  "Mobile Responsive",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-[#1A1A1A]/10 bg-[#E4E2DF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1A1A1A]/80">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col justify-end gap-x-3 gap-y-2 lg:border-l lg:border-[#1A1A1A]/10 lg:pl-8">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-between rounded-4xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider pl-6 pr-1.5 py-2 transition-colors">
                <span>EXPLORE DEMO DETAILS</span>
                <span className="w-10 h-10 rounded-4xl bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
                  <LuChevronsRight className="w-4 h-4" />
                </span>
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-3.5 rounded-xl border border-[#1A1A1A]/15 bg-[#dff7dc] hover:bg-[#8dfc93] text-[#00ff40] hover:text-white px-4 py-3 text-xs font-bold transition-colors">
                <FaWhatsapp className="w-6 h-6 text-[#25D366] text-center" />
                <span>Request This Storefront For Your Brand</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* 4 STUDIO COMMITMENT PILLARS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-2">
          {STUDIO_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#F98B1D]">
                      {pillar.code}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4E2DF] text-[#1A1A1A]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold tracking-tight text-[#1A1A1A]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 px-2 text-xs leading-relaxed text-[#1A1A1A]/75">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
