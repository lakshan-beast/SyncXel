// import { motion, useReducedMotion } from "framer-motion";
// import { HiArrowUpRight, HiOutlineSquares2X2 } from "react-icons/hi2";
// import { Link } from "react-router-dom";

// export default function ProjectsHeader() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative px-5 sm:px-8 lg:px-12 pt-20 sm:pt-36 pb-8 sm:pb-10 bg-white dark:bg-slate-950 rounded-b-3xl">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}>
//             <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-blue-600 uppercase">
//               <span className="h-px w-8 bg-blue-300" />
//               <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
//                 Selected Work
//               </span>
//             </span>

//             <motion.h1
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}
//               className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-6xl">
//               Ideas turned into
//               <span className="block text-blue-800 dark:text-blue-700">
//                 digital experiences.
//               </span>
//             </motion.h1>
//           </motion.div>

//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.15 }}
//             className="lg:pb-2 text-left sm:text-right">
//             <p className="max-w-2xl text-sm leading-tight text-slate-500 dark:text-slate-400 sm:text-base">
//               A collection of client work, independent concepts and personal
//               projects. Each project represents an opportunity to explore ideas,
//               solve problems and create meaningful digital experiences.
//             </p>

//             <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-7 sm:justify-end">
//               <Link
//                 to="/#contact-section"
//                 className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all">
//                 Start a Project
//                 <HiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//               </Link>

//               <span className="text-sm text-slate-500 dark:text-slate-400">
//                 A closer look at what we create.
//               </span>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";

// export default function ProjectsHeader() {
//   const shouldReduceMotion = useReducedMotion();

//   const fadeUp = {
//     hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: shouldReduceMotion ? 0 : 0.55,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   return (
//     <section className="px-5 pb-10 pt-36 sm:px-8 sm:pt-44 lg:px-10">
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: {
//             transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
//           },
//         }}
//         className="mx-auto flex max-w-3xl flex-col items-center text-center">
//         <motion.div variants={fadeUp}>
//           <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//             <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//             Selected Work
//           </span>
//         </motion.div>

//         <motion.h1
//           variants={fadeUp}
//           className="mt-7 font-heading text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.05em]">
//           <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
//             Client Projects &amp;
//           </span>{" "}
//           <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//             Case Studies.
//           </span>
//         </motion.h1>

//         <motion.p
//           variants={fadeUp}
//           className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//           A curation of client builds, independent UI concepts, and full-stack
//           web applications engineered with React, Tailwind CSS, and Framer
//           Motion.
//         </motion.p>
//       </motion.div>
//     </section>
//   );
// }

import React from "react";
import { motion } from "framer-motion";
import { LuBadgeCheck, LuPlay, LuLayoutGrid } from "react-icons/lu";

export default function ProjectsHeader({
  activeCategory,
  onSelectCategory,
  categories,
  counts,
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-12 sm:pb-16 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-4 hidden lg:block select-none">
        <span className="font-pixel text-[6.5rem] leading-none tracking-tight text-white/75">
          Archive
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl">
          {/* Top Index */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
              ( STUDIO // WORK &amp; DEMOS )
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-3.5 py-1 rounded bg-[#1A1A1A] text-[#F98B1D]">
              LIVE STOREFRONTS &amp; BUILDS
            </span>
          </div>

          {/* Stepped Architectural Headline */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              TEST LIVE DEMOS.
            </h1>
            <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              EXPLORE REAL
            </p>
            <p className="pl-8 sm:pl-24 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
              SHIPPED WORK.
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1A1A1A]/75">
            Try our interactive e-commerce demos directly on your phone, read
            case studies from commissioned client builds, or pick a visual
            concept style to launch your own brand.
          </p>

          {/* Quick Trust Legend */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#1A1A1A]/75">
            <span className="inline-flex items-center gap-2.5 sm:border-r-2 sm:border-[#1A1A1A]/20 sm:pr-3">
              <LuPlay className="w-3.5 h-3.5 text-[#F98B1D]" />
              Option 02 : Customizable Live Demos
            </span>
            <span className="inline-flex items-center gap-2.5 sm:border-r-2 sm:border-[#1A1A1A]/20 sm:pr-3">
              <LuBadgeCheck className="w-3.5 h-3.5 text-emerald-700" />
              Client Approved Showcase
            </span>
            <a
              href="#visual-concepts"
              className="inline-flex items-center gap-2.5 underline decoration-[#F98B1D] underline-offset-4 hover:text-[#1A1A1A]">
              <LuLayoutGrid className="w-3.5 h-3.5 text-[#F98B1D]" />
              Jump to Option 03 Visual Concepts  ↓
            </a>
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-10 pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs"
                    : "bg-[#F3F1ED] text-[#1A1A1A]/80 border-[#1A1A1A]/12 hover:bg-white hover:text-[#1A1A1A]"
                }`}>
                <span>{cat}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-[#F98B1D] text-[#1A1A1A]"
                      : "bg-[#E4E2DF] text-[#1A1A1A]/70"
                  }`}>
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
