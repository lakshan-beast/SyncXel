// import React, { useMemo, useState } from "react";
// import SEO from "../components/common/SEO";

// import UiPacksTab from "../components/pages/ui-packs/UiPageTab";
// import { uiPacksData } from "../data/uiPacks";

// export default function UIPacksPage() {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const categories = useMemo(
//     () => ["All", ...new Set(uiPacksData.map((pack) => pack.category))],
//     [],
//   );

//   const filteredPacks = useMemo(() => {
//     if (activeCategory === "All") return uiPacksData;

//     return uiPacksData.filter((pack) => pack.category === activeCategory);
//   }, [activeCategory]);

//   return (
//     <main className="min-h-screen bg-slate-50 dark:bg-slate-900">
//       <section className="relative px-5 sm:px-8 lg:px-12 pt-20 sm:pt-32 pb-8 sm:pb-10 rounded-b-3xl">
//         <div className="max-w-7xl mx-auto">
//           {/* Page Header */}
//           <div className="max-w-3xl mb-10">
//             <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-blue-600 uppercase">
//               <span className="h-px w-8 bg-blue-300" />
//               <span className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">
//                 premium ui collections{" "}
//               </span>
//             </span>

//             <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
//               Premium{" "}
//               <span className="text-blue-800 dark:text-blue-700">
//                 UI Packs
//               </span>
//             </h1>

//             <p className="max-w-2xl text-sm leading-tight text-slate-500 dark:text-slate-400 sm:text-base">
//               Carefully crafted UI collections designed to help you build
//               modern, responsive and professional digital experiences.
//             </p>
//           </div>

//           <UiPacksTab
//             componentsData={filteredPacks}
//             categories={categories}
//             activeCategory={activeCategory}
//             setActiveCategory={setActiveCategory}
//           />
//         </div>
//       </section>
//     </main>
//   );
// }


// import React, { useState, useMemo } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiOutlineShieldCheck,
//   HiOutlineCodeBracket,
//   HiOutlineArrowPath,
//   HiArrowUpRight,
// } from "react-icons/hi2";

// import SEO from "../components/common/SEO";
// import UiPacksTab from "../components/pages/ui-packs/UiPackTab";
// // Import your existing UI packs array here:
// import { uiPacksData } from "../data/uiPacks";

// const benefits = [
//   {
//     icon: HiOutlineShieldCheck,
//     title: "Commercial License",
//     description: "Unlimited personal & commercial client projects included.",
//   },
//   {
//     icon: HiOutlineCodeBracket,
//     title: "React + Tailwind CSS",
//     description: "Clean, modular JSX/TSX code with Framer Motion animations.",
//   },
//   {
//     icon: HiOutlineArrowPath,
//     title: "Lifetime Updates",
//     description: "Free access to all future sections & improvements per pack.",
//   },
// ];

// export default function UiPacksPage() {
//   const [activeCategory, setActiveCategory] = useState("All");
//   const shouldReduceMotion = useReducedMotion();

//   const packs = Array.isArray(uiPacksData) ? uiPacksData : [];

//   const categories = useMemo(() => {
//     const unique = Array.from(
//       new Set(packs.map((p) => p.category).filter(Boolean))
//     );
//     return ["All", ...unique];
//   }, [packs]);

//   const filteredPacks = useMemo(() => {
//     if (activeCategory === "All") return packs;
//     return packs.filter((p) => p.category === activeCategory);
//   }, [packs, activeCategory]);

//   return (
//     <>
//       <SEO
//         title="Pro UI Packs — Commercial React & Tailwind Kits | Syncxel Studio"
//         description="Production-grade React, Tailwind CSS, and Framer Motion UI kits designed for SaaS landing pages, dashboards, and modern web products."
//         path="/ui-packs"
//       />

//       <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
//         {/* Architectural Hairline Grid */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_50%,transparent_100%)]"
//         />

//         {/* Top Emerald Aurora Beam */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.15] blur-[130px]"
//         />

//         {/* Hero Header */}
//         <section className="px-5 pb-12 pt-36 sm:px-8 sm:pt-44 lg:px-10">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//             className="mx-auto flex max-w-3xl flex-col items-center text-center"
//           >
//             <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//               Commercial UI Kits
//             </span>

//             <h1 className="mt-7 font-heading text-[clamp(2.6rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.05em]">
//               <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
//                 Pro UI
//               </span>{" "}
//               <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//                 Packs.
//               </span>
//             </h1>

//             <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//               Production-ready React &amp; Tailwind CSS component collections
//               engineered for high-conversion SaaS sites, dashboards, and modern
//               web applications.
//             </p>
//           </motion.div>

//           {/* Custom / Bundle Highlight Bar */}
//           <div className="mx-auto mt-10 max-w-6xl">
//             <div className="relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/[0.12] via-[#0B0F0D] to-[#0B0B0E] p-5 sm:flex-row sm:items-center sm:px-7">
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
//               />

//               <div className="flex flex-wrap items-center gap-3">
//                 <span className="rounded-lg border border-emerald-400/30 bg-emerald-400/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
//                   Studio Bundle
//                 </span>
//                 <p className="text-xs font-medium text-zinc-200 sm:text-sm">
//                   Need a custom UI pack or full agency build tailored to your
//                   brand?
//                 </p>
//               </div>

//               <Link
//                 to="/contact"
//                 className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-[#050507] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
//               >
//                 Request Custom Kit
//                 <HiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </Link>
//             </div>
//           </div>
//         </section>

//         {/* Main UI Packs Grid */}
//         <section className="px-5 pb-16 sm:px-8 lg:px-10">
//           <UiPacksTab
//             componentsData={filteredPacks}
//             categories={categories}
//             activeCategory={activeCategory}
//             setActiveCategory={setActiveCategory}
//           />
//         </section>

//         {/* 3-Column Commercial License & Benefits Strip */}
//         <section className="px-5 pb-24 pt-4 sm:px-8 lg:px-10">
//           <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3">
//             {benefits.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <div
//                   key={item.title}
//                   className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5"
//                 >
//                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//                     <Icon className="h-5 w-5" />
//                   </div>
//                   <div>
//                     <h3 className="font-heading text-sm font-bold text-[#FAFAFA]">
//                       {item.title}
//                     </h3>
//                     <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
//                       {item.description}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }


import React, { useState, useMemo } from "react";
import { uiPacksData } from "../data/uiPacksData";
import UiPacksHeader from "../components/pages/ui-packs/UiPacksHeader";
import UiPackCard from "../components/pages/ui-packs/UiPacksCard";
import UiPacksBundleBanner from "../components/pages/ui-packs/UiPacksBundleBanner";

export default function AllUIPage() {
  const [activeCategory, setActiveCategory] = useState("All Packs");
  const [statusFilter, setStatusFilter] = useState("all");

  // uiPacksData වලින් dynamic categories ටික auto-build කරගන්නවා
  const categories = useMemo(() => {
    const unique = Array.from(new Set(uiPacksData.map((p) => p.category)));
    return ["All Packs", ...unique];
  }, []);

  const filteredPacks = useMemo(() => {
    return uiPacksData.filter((pack) => {
      const matchesCat =
        activeCategory === "All Packs" || pack.category === activeCategory;

      const isCreating = pack.status?.toLowerCase().includes("creating");
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "creating" && isCreating) ||
        (statusFilter === "active" && !isCreating);

      return matchesCat && matchesStatus;
    });
  }, [activeCategory, statusFilter]);

  return (
    <main className="min-h-screen w-full bg-[#E4E2DF] text-[#1A1A1A]">
      <UiPacksHeader
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        statusFilter={statusFilter}
        onSelectStatusFilter={setStatusFilter}
        totalPacks={uiPacksData.length}
      />

      {/* Pro UI Packs Grid */}
      <section className="max-w-[1440px] mx-auto py-14 sm:py-20 px-5 sm:px-10 lg:px-14">
        {filteredPacks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPacks.map((pack, idx) => (
              <UiPackCard key={pack.id} pack={pack} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-12 text-center space-y-3">
            <h3 className="text-lg font-bold text-[#1A1A1A]">
              No UI packs match this filter
            </h3>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/70">
              Reset the category or build-status filter to view all Pro UI
              Packs.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All Packs");
                setStatusFilter("all");
              }}
              className="rounded-xl bg-[#1A1A1A] px-4 py-2.5 font-pixel text-[10px] uppercase text-white cursor-pointer"
            >
              SHOW ALL PACKS
            </button>
          </div>
        )}
      </section>

      <UiPacksBundleBanner />
    </main>
  );
}