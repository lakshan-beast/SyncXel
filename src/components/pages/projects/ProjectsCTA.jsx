// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { HiArrowUpRight, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

// export default function ProjectsCTA() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="bg-white px-5 py-4 dark:bg-slate-950 sm:px-8 lg:px-10">
//       <motion.div
//         initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6 }}
//         className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-7 py-16 dark:border-blue-400/10 dark:from-blue-950/40 dark:via-slate-900 dark:to-indigo-950/40 sm:px-12 lg:px-16">
//         <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

//         <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
//           <div className="max-w-2xl">
//             <div className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
//               <HiOutlineChatBubbleLeftRight className="text-lg" />
//               Have an idea?
//             </div>

//             <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
//               Let's build something
//               <span className="text-blue-600 dark:text-blue-400">
//                 {" "}
//                 meaningful.
//               </span>
//             </h2>

//             <p className="mt-5 text-base leading-tight text-slate-600 dark:text-slate-400">
//               Have a project in mind? Let's discuss your idea and explore how we
//               can turn it into a useful digital experience.
//             </p>
//           </div>

//           <Link
//             to="/#contact-section"
//             className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700">
//             Let's Talk
//             <HiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//           </Link>
//         </div>
//       </motion.div>
//     </section>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { HiArrowUpRight } from "react-icons/hi2";

// export default function ProjectsCTA() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="px-5 pb-24 pt-6 sm:px-8 lg:px-10">
//       <motion.div
//         initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//         className="relative mx-auto max-w-6xl overflow-hidden rounded-[24px] border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.11] via-[#0B0F0D] to-[#0B0B0E] p-7 sm:p-10 lg:p-12"
//       >
//         {/* Top 1px Specular Highlight */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
//         />

//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/[0.12] blur-[90px]"
//         />

//         <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
//           <div className="max-w-xl">
//             <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//               // Start Your Project
//             </span>

//             <h2 className="mt-2.5 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
//               Ready to build something{" "}
//               <span className="text-emerald-400">ambitious?</span>
//             </h2>

//             <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
//               Have a project in mind? Let&apos;s collaborate to turn your idea
//               into a high-converting digital flagship.
//             </p>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
//             <Link
//               to="/contact"
//               className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 text-xs font-bold text-[#050507] shadow-[0_0_28px_-5px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
//             >
//               Let&apos;s Collaborate
//               <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>

//             <Link
//               to="/services"
//               className="inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-[#070709] px-5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
//             >
//               Our Services
//             </Link>
//           </div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { LuChevronsRight, LuSparkles } from "react-icons/lu";
import { getWhatsAppLink } from "../../../data/siteData";

export default function ProjectsCTA() {
  const whatsappUrl = getWhatsAppLink(
    "Hi Syncxel Studio! I checked your Work & Demos page and want to discuss a custom website for my brand.",
  );

  return (
    <section className="w-full bg-[#E4E2DF] text-[#1A1A1A] py-14 sm:py-20 px-5 sm:px-10 lg:px-14 border-t border-[#1A1A1A]/10">
      <div className="max-w-[1440px] mx-auto rounded-2xl border border-[#1A1A1A] bg-[#1A1A1A] p-7 sm:p-10 lg:p-12 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-[#F98B1D]">
              <LuSparkles className="w-3.5 h-3.5" />
              OPTION 01 // CUSTOM BUILD FROM YOUR VISION
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Have a completely different layout or brand idea in mind?
            </h2>

            <p className="text-xs sm:text-sm leading-relaxed text-[#E4E2DF]/75 px-2">
              Demos and concepts are just starting points. Share your brand
              colors, reference links, or product catalog—and we will engineer a
              bespoke website tailored strictly to your business.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0 max-w-full">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-4.5 rounded-4xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider pl-6 pr-1.5 py-1.5 transition-colors w-full sm:w-fit">
              <span>PITCH YOUR IDEA</span>
              <span className="w-10 h-10 rounded-r-4xl rounded-l-sm bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
                <LuChevronsRight className="w-4 h-4" />
              </span>
            </a>

            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-4xl border border-white/15 bg-white/[0.07] hover:bg-white/[0.14] px-6 py-3.5 text-[11px] uppercase tracking-wider text-white transition-colors w-full sm:w-fit">
              VIEW 10-DAY SPRINT
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
