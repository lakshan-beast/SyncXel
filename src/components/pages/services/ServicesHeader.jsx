// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { HiArrowRight, HiOutlineSparkles } from "react-icons/hi";

// export default function ServicesHeader() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-8 sm:pb-10 bg-white dark:bg-slate-950 rounded-b-3xl">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-end">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}>
//             <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-emerald-600 uppercase">
//               <span className="h-px w-8 bg-emerald-300" />
//               <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
//                 What We Offer
//               </span>
//             </span>

//             <motion.h1
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}
//               className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-6xl">
//               Digital solutions.
//               <span className="block text-emerald-800 dark:text-emerald-700">
//                 Built with purpose.
//               </span>
//             </motion.h1>
//           </motion.div>

//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.15 }}
//             className="lg:pb-2 text-left sm:text-right">
//             <p className="max-w-2xl text-sm leading-tight text-slate-500 dark:text-slate-400 sm:text-base ">
//               From thoughtful interface design to responsive website
//               development, we help turn ideas into meaningful digital
//               experiences built around your goals.
//             </p>

//             <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-7 sm:justify-end">
//               <a
//                 href="#core-services"
//                 className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition-all">
//                 Explore Services
//                 <HiArrowRight className="w-4 h-4" />
//               </a>

//               <Link
//                 to="/projects"
//                 className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors">
//                 View Our Work
//                 <HiArrowRight className="w-4 h-4" />
//               </Link>
//             </div>
//           </motion.div>
//         </div>

//         <div className="mt-8 sm:mt-10 border-t border-slate-200 pt-5 flex flex-wrap  gap-x-8 gap-y-3 text-[11px] font-semibold tracking-wider uppercase text-slate-400/70 ">
//           <span>Interface Design</span>
//           <span>Website Development</span>
//           <span>Custom Solutions</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { HiArrowRight, HiArrowUpRight } from "react-icons/hi2";

// export default function ServicesHeader() {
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
//     <section className="relative isolate overflow-hidden bg-[#050507] px-5 pb-16 pt-36 sm:px-8 sm:pb-20 sm:pt-44 lg:px-10">
//       {/* Architectural 64px Hairline Grid */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]"
//       />

//       {/* Top Emerald Studio Aurora Beam */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[580px] w-[860px] -translate-x-1/2 rounded-full bg-emerald-500/[0.5] blur-[130px]"
//       />

//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: {
//             transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
//           },
//         }}
//         className="mx-auto flex max-w-4xl flex-col items-center text-center">
//         {/* Top Badge */}
//         <motion.div variants={fadeUp}>
//           <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//             <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//             Studio Services
//           </span>
//         </motion.div>

//         {/* Main Headline */}
//         <motion.h1
//           variants={fadeUp}
//           className="mt-7 font-heading text-[clamp(2.6rem,6.4vw,4.9rem)] font-bold leading-[1.02] tracking-[-0.05em]">
//           <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
//             Custom Web Design
//           </span>
//           <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//             &amp; Engineering.
//           </span>
//         </motion.h1>

//         {/* Subtitle */}
//         <motion.p
//           variants={fadeUp}
//           className="mt-6 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//           We build high-performance web experiences, custom React applications,
//           and bespoke digital products designed around your business goals.
//         </motion.p>

//         {/* CTAs */}
//         <motion.div
//           variants={fadeUp}
//           className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
//           <Link
//             to="/contact"
//             className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-400 px-7 text-sm font-bold text-[#050507] shadow-[0_0_32px_-5px_rgba(52,211,153,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 sm:w-auto">
//             Start a Project
//             <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//           </Link>

//           <Link
//             to="/projects"
//             className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] px-6 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#111116] sm:w-auto">
//             View Our Work
//             <HiArrowRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:translate-x-0.5" />
//           </Link>
//         </motion.div>

//         {/* Minimal Capability Strip */}
//         <motion.div
//           variants={fadeUp}
//           className="mt-14 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 border-t border-white/[0.07] pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
//           <span>Interface Design</span>
//           <span className="hidden h-1 w-1 rounded-full bg-emerald-500/50 sm:inline-block" />
//           <span>React &amp; Tailwind Engineering</span>
//           <span className="hidden h-1 w-1 rounded-full bg-emerald-500/50 sm:inline-block" />
//           <span>Custom Web Solutions</span>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuChevronsRight, LuArrowDownRight } from "react-icons/lu";
import { getWhatsAppLink } from "../../../data/siteData";

const SECTION_JUMPS = [
  { label: "01 // Engagement Options", href: "#engagement-options" },
  { label: "02 // Focused Niches", href: "#target-niches" },
  { label: "03 // 10-Day Sprint", href: "#sprint-timeline" },
  { label: "04 // Client FAQs", href: "#services-faq" },
];

export default function ServicesHeader() {
  const whatsappUrl = getWhatsAppLink(
    "Hi Syncxel Studio! I'm exploring your web development services and would like to discuss a project.",
  );

  return (
    <section className="relative w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-14 sm:pb-20 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      {/* Subtle Architectural Corner Pixel Blocks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-8 hidden md:grid grid-cols-3 gap-1 opacity-55">
        <span className="w-5 h-5 bg-[#D4D0C8]" />
        <span className="w-5 h-5 bg-transparent" />
        <span className="w-5 h-5 bg-white/80" />
        <span className="w-5 h-5 bg-transparent" />
        <span className="w-5 h-5 bg-[#F98B1D]/45" />
        <span className="w-5 h-5 bg-[#D4D0C8]" />
      </div>

      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-4 hidden lg:block select-none">
        <span className="font-pixel text-[6.5rem] leading-none tracking-tight text-white/75">
          Services
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl">
          {/* Top Index Badge */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
              ( STUDIO // CAPABILITIES )
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-3.5 py-1 rounded bg-[#1A1A1A] text-[#F98B1D]">
              WEB ENGINEERING &amp; UI
            </span>
          </div>

          {/* Stepped Architectural Headline */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              YOUR VISION FIRST.
            </h1>
            <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              ENGINEERED FOR
            </p>
            <p className="pl-8 sm:pl-24 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
              REAL CONVERSIONS.
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1A1A1A]/75">
            We build custom fashion storefronts, D2C product websites, and
            personal brand portfolios—starting directly from your brand idea or
            by customizing our launch-ready live demos and visual concepts.
          </p>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4.5 bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[11px] sm:text-xs tracking-wider uppercase rounded-4xl pl-6 pr-1.5 py-1.5 transition-all duration-200 shadow-xs">
              <span>DISCUSS YOUR IDEA</span>
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5">
                <LuChevronsRight className="w-4 h-4" />
              </span>
            </a>

            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-4xl border border-[#1A1A1A]/15 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-6 py-3.5 font-mono text-[11px] sm:text-xs tracking-wider uppercase text-[#1A1A1A] transition-colors">
              TEST LIVE DEMOS
            </Link>
          </div>
        </motion.div>

        {/* Bottom Section Jump Bar */}
        <div className="mt-6 pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-x-3 gap-y-2">
          {SECTION_JUMPS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-center gap-3.5 rounded-xl border border-[#1A1A1A]/12 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-4 py-2 font-mono text-[11px] font-semibold text-[#1A1A1A]/80 transition-colors">
              <span>{item.label}</span>
              <LuArrowDownRight className="w-3.5 h-3.5 text-[#F98B1D]" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
