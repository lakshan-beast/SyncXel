// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { HiOutlineSparkles } from "react-icons/hi2";

// export default function ContactHeader() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <motion.div
//       initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ duration: 0.6 }}>
//       <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/60 px-4 py-2 dark:border-white/10 dark:bg-white/[0.04]">
//         <HiOutlineSparkles className="text-sm text-blue-500" />
//         <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300">
//           Let's work together
//         </span>
//       </div>

//       <h2 className="text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl lg:text-[3.5rem]">
//         Have a project
//         <br />
//         in mind?
//         <br />
//         <span className="text-slate-400 dark:text-slate-500">
//           Let's make it happen.
//         </span>
//       </h2>

//       <p className="mt-6 max-w-lg text-sm leading-tight text-slate-600 dark:text-slate-400 sm:text-base">
//         Whether you're building a business website, exploring our UI resources,
//         or bringing a new idea to life, we'd love to hear about it.
//       </p>
//     </motion.div>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { HiOutlineArrowUpRight } from "react-icons/hi2";

// export default function ContactHeader() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end lg:gap-16 mb-6 ">
//       <div>
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mb-5 flex items-center gap-3">
//           <span className="h-px w-8 bg-blue-500" />

//           <span className="text-xs font-semibold tracking-[0.25em] text-blue-600 dark:text-blue-400">
//             LET'S WORK TOGETHER
//           </span>
//         </motion.div>

//         <motion.h2
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6, delay: 0.1 }}
//           className="max-w-xl text-4xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] dark:text-white">
//           Have a project in mind?{" "}
//           <span className="text-blue-600 dark:text-blue-400 block">
//             Let's make it happen.
//           </span>
//         </motion.h2>
//       </div>

//       <motion.div
//         initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6, delay: 0.2 }}
//         className="flex flex-col items-start gap-6 lg:items-end lg:justify-between">
//         <p className="max-w-md text-base leading-tight text-slate-600 lg:text-right dark:text-slate-400">
//           Whether you're building a business website, exploring our UI
//           resources, or bringing a new idea to life, we'd love to hear about it.
//         </p>

//         <a
//           href="mailto:syncxelofficial@gmail.com"
//           className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400">
//           Get in Touch
//           <HiOutlineArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
//         </a>
//       </motion.div>
//     </div>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { HiOutlineArrowUpRight } from "react-icons/hi2";

// export default function ContactHeader() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <div className="mb-8 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:items-end lg:gap-16">
//       <div>
//         <motion.div
//           initial={reduceMotion ? false : { opacity: 0, y: 15 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="mb-5 flex items-center gap-3">
//           <span className="h-px w-8 bg-emerald-400" />

//           <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
//             Let's work together
//           </span>
//         </motion.div>

//         <motion.h2
//           initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.55, delay: 0.1 }}
//           className="max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
//           Have a project in mind?
//           <span className="mt-1 block text-emerald-400">
//             Let's make it happen.
//           </span>
//         </motion.h2>
//       </div>

//       <motion.div
//         initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.55, delay: 0.2 }}
//         className="flex flex-col items-start gap-5 lg:items-end">
//         <p className="max-w-md text-sm leading-7 text-slate-400 sm:text-base lg:text-right">
//           Whether you're building a business website, exploring our UI
//           resources, or bringing a new idea to life, we'd love to hear about it.
//         </p>

//         <a
//           href="mailto:syncxelofficial@gmail.com"
//           className="group inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-6 py-3.5 text-sm font-semibold text-emerald-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-400 hover:text-[#080f1e]">
//           Get in Touch
//           <HiOutlineArrowUpRight className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//         </a>
//       </motion.div>
//     </div>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";

// export default function ContactHeader() {
//   const reduceMotion = useReducedMotion();

//   const fadeUp = {
//     hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: reduceMotion ? 0 : 0.55,
//         ease: [0.22, 1, 0.36, 1],
//       },
//     },
//   };

//   return (
//     <motion.div
//       initial="hidden"
//       animate="visible"
//       variants={{
//         visible: {
//           transition: { staggerChildren: reduceMotion ? 0 : 0.08 },
//         },
//       }}
//       className="mx-auto flex max-w-3xl flex-col items-center text-center">
//       <motion.div variants={fadeUp}>
//         <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//           <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//           Get in Touch
//         </span>
//       </motion.div>

//       <motion.h1
//         variants={fadeUp}
//         className="mt-7 font-heading text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.05em]">
//         <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
//           Start a Project
//         </span>{" "}
//         <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//           With Us.
//         </span>
//       </motion.h1>

//       <motion.p
//         variants={fadeUp}
//         className="mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//         Let&apos;s build something ambitious together. Tell us about your
//         project, timeline, or UI requirements and we&apos;ll get back within 24
//         hours.
//       </motion.p>
//     </motion.div>
//   );
// }

import React from "react";
import { motion } from "framer-motion";
import { LuClock, LuMapPin } from "react-icons/lu";
import { STUDIO_CONFIG } from "../../../data/siteData";

export default function ContactHeader() {
  return (
    <section className="relative w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-12 sm:pb-16 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-3 hidden lg:block select-none">
        <span className="font-pixel text-[6.5rem] leading-none tracking-tight text-white/75">
          Connect
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl">
          {/* Top Index & Live Availability */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
              ( STUDIO // INITIATE )
            </span>
            <span className="inline-flex items-center gap-4 rounded bg-[#1A1A1A] px-3.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F98B1D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F98B1D] animate-pulse" />
              ACCEPTING NEW SPRINTS
            </span>
          </div>

          {/* Stepped Architectural Headline */}
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              START A PROJECT.
            </h1>
            <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
              NO LONG FORMS.
            </p>
            <p className="pl-8 sm:pl-24 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
              DIRECT REPLY.
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1A1A1A]/75">
            Pick a 1-tap quick message below if you are in a hurry, or send a
            short brief—you will talk directly with the lead engineer, not a
            sales middleman.
          </p>

          {/* Status Metadata Strip */}
          <div className="mt-8 pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-mono text-[#1A1A1A]/75">
            <span className="inline-flex items-center gap-2">
              <LuMapPin className="w-4 h-4 text-[#F98B1D]" />
              {STUDIO_CONFIG.location} (UTC+5:30)
            </span>
            <span className="inline-flex items-center gap-2">
              <LuClock className="w-4 h-4 text-[#F98B1D]" />
              Avg. Response: Under 2 Hours
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
