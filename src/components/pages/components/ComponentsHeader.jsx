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

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { HiGift } from "react-icons/hi";
// import {
//   HiCheckCircle,
//   HiOutlineMagnifyingGlass,
//   HiOutlineXMark,
// } from "react-icons/hi2";
// import { MdOutlineTipsAndUpdates } from "react-icons/md";

// const features = [
//   "React & Tailwind CSS",
//   "Framer Motion Ready",
//   "Copy & Paste Snippets",
//   "Interactive Live Preview",
// ];

// export default function HubHeader({
//   searchQuery = "",
//   onSearchChange = () => {},
// }) {
//   const shouldReduceMotion = useReducedMotion();

//   const currentDate = new Date();
//   const monthName = currentDate.toLocaleString("en-US", { month: "long" });
//   const currentYear = currentDate.getFullYear();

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
//     <section className="px-5 pb-8 pt-36 sm:px-8 sm:pt-44 lg:px-10">
//       <motion.div
//         initial="hidden"
//         animate="visible"
//         variants={{
//           visible: {
//             transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
//           },
//         }}
//         className="mx-auto flex max-w-3xl flex-col items-center text-center">
//         {/* Top Badge */}
//         <motion.div variants={fadeUp}>
//           <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//             <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//             Free UI Library
//           </span>
//         </motion.div>

//         {/* Main Headline */}
//         <motion.h1
//           variants={fadeUp}
//           className="mt-7 font-heading text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.05em]">
//           <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
//             Free React
//           </span>{" "}
//           <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//             Components.
//           </span>
//         </motion.h1>

//         {/* Description */}
//         <motion.p
//           variants={fadeUp}
//           className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//           Explore our collection of free, copy-paste React UI components built
//           with Tailwind CSS and Framer Motion.
//         </motion.p>

//         {/* Search Input */}
//         <motion.div variants={fadeUp} className="relative mt-8 w-full max-w-md">
//           <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => onSearchChange(e.target.value)}
//             placeholder="Search components in this category..."
//             aria-label="Search components"
//             className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#0B0B0E] pl-11 pr-10 text-xs text-[#FAFAFA] outline-none transition-all placeholder:text-zinc-500 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10 sm:text-sm"
//           />

//           {searchQuery && (
//             <button
//               type="button"
//               onClick={() => onSearchChange("")}
//               aria-label="Clear search"
//               className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-500 transition-colors hover:text-white">
//               <HiOutlineXMark className="h-4 w-4" />
//             </button>
//           )}
//         </motion.div>

//         {/* Metadata & Feature Pills */}
//         <motion.div
//           variants={fadeUp}
//           className="mt-6 flex flex-wrap items-center justify-center gap-2">
//           <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-[11px] text-zinc-400">
//             <MdOutlineTipsAndUpdates className="h-3.5 w-3.5 text-emerald-400" />
//             Updated:{" "}
//             <strong className="font-semibold text-zinc-200">
//               {monthName} {currentYear}
//             </strong>
//           </span>

//           <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-[11px] text-zinc-400">
//             <HiGift className="h-3.5 w-3.5 text-emerald-400" />
//             Free for Personal &amp; Client Work
//           </span>

//           {features.map((feature) => (
//             <span
//               key={feature}
//               className="hidden items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-[11px] text-zinc-400 sm:inline-flex">
//               <HiCheckCircle className="h-3.5 w-3.5 text-emerald-400" />
//               {feature}
//             </span>
//           ))}
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }


import React, { useState } from "react";
import { motion } from "framer-motion";
import { LuSearch, LuX, LuShare2, LuCheck } from "react-icons/lu";
import GitHubStarButton from "../../common/GitHubStarButton";

export default function ComponentsHeader({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  totalInCategory,
}) {
  const [shared, setShared] = useState(false);

  const handleSharePage = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Syncxel Studio — Free React & Tailwind UI Components",
          url,
        });
        return;
      } catch {
        // User cancelled native share
      }
    }
    navigator.clipboard.writeText(url);
    setShared(true);
    setTimeout(() => setShared(false), 2200);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] pt-32 sm:pt-36 pb-10 sm:pb-14 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-4 hidden lg:block select-none"
      >
        <span className="font-pixel text-[6rem] leading-none tracking-tight text-white/75">
          DevVault
        </span>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Top Row: Headline + GitHub Star Pill */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/70">
                ( DEVHUB // FREE VAULT )
              </span>
              <span className="font-pixel text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-[#1A1A1A] text-[#F98B1D]">
                100+ REACT COMPONENTS
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.2rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.06]">
                INTERACTIVE UI.
              </h1>
              <p className="pl-4 sm:pl-12 text-3xl sm:text-5xl lg:text-[3.2rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.06]">
                COPY &amp; SHIP FAST.
              </p>
            </div>

            <p className="mt-4 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
              Production-ready React, Tailwind CSS, and Framer Motion
              components. Test live interactions across light, stone, and dark
              surfaces—and copy clean JSX directly on desktop.
            </p>
          </motion.div>

          {/* Right Actions: GitHub Star + Mobile/Desktop Link Share */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <GitHubStarButton className="h-11" />

            <button
              type="button"
              onClick={handleSharePage}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#1A1A1A]/15 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3.5 text-xs font-semibold text-[#1A1A1A] transition-colors cursor-pointer"
              title="Copy link to open on desktop"
            >
              {shared ? (
                <>
                  <LuCheck className="w-4 h-4 text-[#F98B1D]" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <LuShare2 className="w-4 h-4 text-[#F98B1D]" />
                  <span>Share Vault</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Filter & Search Controls */}
        <div className="mt-9 pt-6 border-t border-[#1A1A1A]/10 space-y-4">
          {/* Search Bar + Active Category Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <LuSearch className="w-4 h-4 text-[#1A1A1A]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={`Search inside ${activeCategory}...`}
                className="w-full rounded-xl border border-[#1A1A1A]/14 bg-[#F3F1ED] focus:bg-white focus:border-[#F98B1D] pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#1A1A1A]/45 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/50 hover:text-[#1A1A1A] cursor-pointer"
                >
                  <LuX className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="font-mono text-[11px] font-semibold text-[#1A1A1A]/65">
              CATEGORY: <span className="text-[#1A1A1A]">{activeCategory}</span>{" "}
              ({totalInCategory})
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-2xs"
                      : "bg-[#F3F1ED] text-[#1A1A1A]/80 border-[#1A1A1A]/12 hover:bg-white hover:text-[#1A1A1A]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}