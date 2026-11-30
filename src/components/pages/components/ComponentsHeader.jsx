// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { HiGift } from "react-icons/hi";
// import { HiArrowLeft, HiCheckCircle } from "react-icons/hi2";
// import { MdOutlineTipsAndUpdates } from "react-icons/md";

// const features = [
//   "React & Tailwind CSS",
//   "Framer Motion Support",
//   "Copy & Paste Ready",
//   "Interactive Live Preview",
//   "Fully Responsive Layouts",
//   "Reusable Components",
// ];

// export default function HubHeader() {
//   const shouldReduceMotion = useReducedMotion();

//   const currentDate = new Date();
//   const monthName = currentDate.toLocaleString("en-US", {
//     month: "long",
//   });
//   const currentYear = currentDate.getFullYear();

//   return (
//     <section className="mb-10 font-baloo max-w-7xl mx-auto mt-32">
//       <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
//         {/* LEFT CONTENT */}
//         <div className="space-y-4">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="flex items-center gap-3">
//             <span className="h-px w-8 bg-blue-600" />
//             <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
//               Free Components Library
//             </span>
//           </motion.div>

//           <motion.h1
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6 }}
//             className="text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
//             Free React{" "}
//             <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
//               Components.
//             </span>
//           </motion.h1>

//           <motion.p
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.6, delay: 0.1 }}
//             className="max-w-2xl text-sm leading-tight text-slate-500 dark:text-slate-400 sm:text-base">
//             Explore a collection of reusable React components built with
//             Tailwind CSS and Framer Motion. Preview interactive elements,
//             explore their code, and copy the snippets to use in your own
//             projects.
//           </motion.p>

//           {/* METADATA */}
//           <div className="flex flex-wrap gap-2 pt-1">
//             <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
//               <MdOutlineTipsAndUpdates className="h-4 w-4 text-blue-500" />
//               <span>
//                 Last Updated:{" "}
//                 <strong className="text-slate-900 dark:text-white">
//                   {monthName} {currentYear}
//                 </strong>
//               </span>
//             </div>

//             <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
//               <HiGift className="h-4 w-4 text-blue-500" />
//               <span>Free for Personal & Client Projects</span>
//             </div>
//           </div>

//           {/* BACK BUTTON */}
//           <a
//             href="/"
//             className="inline-flex w-fit items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-blue-700 hover:gap-3 dark:bg-white dark:text-slate-900 dark:hover:bg-blue-500 dark:hover:text-white">
//             <HiArrowLeft className="h-4 w-4" />
//             <span>Back to Home</span>
//           </a>
//         </div>

//         {/* RIGHT FEATURE LIST */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, x: 20 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="grid grid-cols-2 gap-2 sm:gap-3 lg:pb-1">
//           {features.map((feature, index) => (
//             <motion.div
//               key={feature}
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: index * 0.08 }}
//               className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-3 text-xs font-medium text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:px-4">
//               <HiCheckCircle className="h-4 w-4 shrink-0 text-blue-500" />
//               <span>{feature}</span>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HiGift } from "react-icons/hi";
import {
  HiCheckCircle,
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
} from "react-icons/hi2";
import { MdOutlineTipsAndUpdates } from "react-icons/md";

const features = [
  "React & Tailwind CSS",
  "Framer Motion Ready",
  "Copy & Paste Snippets",
  "Interactive Live Preview",
];

export default function HubHeader({
  searchQuery = "",
  onSearchChange = () => {},
}) {
  const shouldReduceMotion = useReducedMotion();

  const currentDate = new Date();
  const monthName = currentDate.toLocaleString("en-US", { month: "long" });
  const currentYear = currentDate.getFullYear();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="px-5 pb-8 pt-36 sm:px-8 sm:pt-44 lg:px-10">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
          },
        }}
        className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Top Badge */}
        <motion.div variants={fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Free UI Library
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={fadeUp}
          className="mt-7 font-heading text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.05em]">
          <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
            Free React
          </span>{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
            Components.
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Explore our collection of free, copy-paste React UI components built
          with Tailwind CSS and Framer Motion.
        </motion.p>

        {/* Search Input */}
        <motion.div variants={fadeUp} className="relative mt-8 w-full max-w-md">
          <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search components in this category..."
            aria-label="Search components"
            className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#0B0B0E] pl-11 pr-10 text-xs text-[#FAFAFA] outline-none transition-all placeholder:text-zinc-500 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10 sm:text-sm"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-500 transition-colors hover:text-white">
              <HiOutlineXMark className="h-4 w-4" />
            </button>
          )}
        </motion.div>

        {/* Metadata & Feature Pills */}
        <motion.div
          variants={fadeUp}
          className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-[11px] text-zinc-400">
            <MdOutlineTipsAndUpdates className="h-3.5 w-3.5 text-emerald-400" />
            Updated:{" "}
            <strong className="font-semibold text-zinc-200">
              {monthName} {currentYear}
            </strong>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-[11px] text-zinc-400">
            <HiGift className="h-3.5 w-3.5 text-emerald-400" />
            Free for Personal &amp; Client Work
          </span>

          {features.map((feature) => (
            <span
              key={feature}
              className="hidden items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-[11px] text-zinc-400 sm:inline-flex">
              <HiCheckCircle className="h-3.5 w-3.5 text-emerald-400" />
              {feature}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
