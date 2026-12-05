// import React, { useMemo, useState } from "react";

// import TemplateComponentsTab from "../components/pages/templates/TemplateTabs";
// import { premiumKits } from "../data/premiumKitData";

// export default function TemplatesPage() {
//   const [activeCategory, setActiveCategory] = useState("All");

//   const categories = useMemo(
//     () => ["All", ...new Set(premiumKits.map((item) => item.category))],
//     [],
//   );

//   const filteredTemplates = useMemo(() => {
//     if (activeCategory === "All") return premiumKits;

//     return premiumKits.filter((item) => item.category === activeCategory);
//   }, [activeCategory]);

//   return (
//     <main className="min-h-screen bg-slate-50 dark:bg-slate-900">
//       <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-32">
//         <div className="max-w-7xl mx-auto">
//           {/* Page Header */}
//           <div className="max-w-3xl mb-10">
//             <span className="text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
//               complete website templates
//             </span>

//             <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-300 mt-4">
//               Website Templates
//             </h1>

//             <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-tight mt-4">
//               Ready-to-use website templates built with modern technologies.
//               Explore live demos, discover what's included, and find a starting
//               point for your next project.
//             </p>
//           </div>

//           <TemplateComponentsTab
//             categories={categories}
//             activeCategory={activeCategory}
//             setActiveCategory={setActiveCategory}
//             componentsData={filteredTemplates}
//           />
//         </div>
//       </section>
//     </main>
//   );
// }

// import React, { useMemo, useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiOutlineMagnifyingGlass,
//   HiOutlineXMark,
//   HiArrowUpRight,
// } from "react-icons/hi2";
// import { FaWhatsapp } from "react-icons/fa";

// import SEO from "../components/common/SEO";
// import TemplateComponentsTab from "../components/pages/templates/TemplateTabs";
// import { premiumKits } from "../data/premiumKitData";

// export default function TemplatesPage() {
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [searchQuery, setSearchQuery] = useState("");
//   const shouldReduceMotion = useReducedMotion();

//   const kits = Array.isArray(premiumKits) ? premiumKits : [];

//   const categories = useMemo(
//     () => [
//       "All",
//       ...new Set(kits.map((item) => item.category).filter(Boolean)),
//     ],
//     [kits],
//   );

//   const filteredTemplates = useMemo(() => {
//     return kits.filter((item) => {
//       const matchesCategory =
//         activeCategory === "All" || item.category === activeCategory;

//       const query = searchQuery.trim().toLowerCase();
//       const matchesSearch =
//         !query ||
//         item.title?.toLowerCase().includes(query) ||
//         item.description?.toLowerCase().includes(query) ||
//         item.category?.toLowerCase().includes(query);

//       return matchesCategory && matchesSearch;
//     });
//   }, [kits, activeCategory, searchQuery]);

//   return (
//     <>
//       <SEO
//         title="Launch-Ready Website Templates | Syncxel Studio"
//         description="Production-grade, fully responsive React & Tailwind CSS website templates and landing pages crafted for modern startups, SaaS, and ambitious brands."
//         path="/templates"
//       />

//       <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
//         {/* Architectural 64px Hairline Grid */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_50%,transparent_100%)]"
//         />

//         {/* Top Emerald Studio Aurora Beam */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.15] blur-[130px]"
//         />

//         {/* Centered Hero Header */}
//         <section className="px-5 pb-10 pt-36 sm:px-8 sm:pt-44 lg:px-10">
//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//             className="mx-auto flex max-w-3xl flex-col items-center text-center">
//             <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//               Website Templates
//             </span>

//             <h1 className="mt-7 font-heading text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.05em]">
//               <span className="bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent">
//                 Launch-Ready
//               </span>{" "}
//               <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//                 Templates.
//               </span>
//             </h1>

//             <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//               Production-grade, fully responsive website templates and landing
//               pages crafted with React, Tailwind CSS, and Framer Motion.
//             </p>

//             {/* Search Input */}
//             <div className="relative mt-8 w-full max-w-md">
//               <HiOutlineMagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 placeholder="Search templates..."
//                 aria-label="Search templates"
//                 className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#0B0B0E] pl-11 pr-10 text-xs text-[#FAFAFA] outline-none transition-all placeholder:text-zinc-500 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10 sm:text-sm"
//               />

//               {searchQuery && (
//                 <button
//                   type="button"
//                   onClick={() => setSearchQuery("")}
//                   aria-label="Clear search"
//                   className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-500 transition-colors hover:text-white">
//                   <HiOutlineXMark className="h-4 w-4" />
//                 </button>
//               )}
//             </div>
//           </motion.div>
//         </section>

//         {/* Templates Showcase Section */}
//         <section className="px-5 pb-16 sm:px-8 lg:px-10">
//           <TemplateComponentsTab
//             categories={categories}
//             activeCategory={activeCategory}
//             setActiveCategory={setActiveCategory}
//             componentsData={filteredTemplates}
//           />
//         </section>

//         {/* Bottom "Need a Custom Design?" CTA Card */}
//         <section className="px-5 pb-24 pt-4 sm:px-8 lg:px-10">
//           <div className="mx-auto max-w-6xl">
//             <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0B0B0E] p-7 sm:p-10 lg:flex-row lg:items-center">
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
//               />
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-emerald-500/[0.1] blur-[90px]"
//               />

//               <div className="relative max-w-xl">
//                 <h2 className="font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
//                   Need a Custom Design?
//                   <span className="mt-1 block text-emerald-400">
//                     Let&apos;s build something bespoke.
//                   </span>
//                 </h2>
//                 <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
//                   Want a template tailored to your brand or a completely custom
//                   web application built from scratch? Partner with Syncxel
//                   Studio.
//                 </p>
//               </div>

//               <div className="relative flex flex-col gap-3 sm:flex-row lg:shrink-0">
//                 <Link
//                   to="/contact"
//                   className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-6 text-xs font-bold text-[#050507] shadow-[0_0_28px_-5px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300">
//                   Start a Project
//                   <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </Link>

//                 <a
//                   href="https://wa.me/94707046840"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#070709] px-5 text-xs font-semibold text-zinc-200 transition-all duration-200 hover:border-emerald-500/40 hover:text-emerald-300">
//                   <FaWhatsapp className="h-4 w-4 text-emerald-400" />
//                   Chat on WhatsApp
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }

import React, { useState, useMemo } from "react";
import { TEMPLATE_CATEGORIES, premiumKits } from "../data/premiumKitData";
import TemplatesHeader from "../components/pages/templates/TemplateHeader";
import TemplateCard from "../components/pages/templates/TemplateCard";
import TemplateLicenseBar from "../components/pages/templates/TemplateLicenseBar";

export default function AllTemplatesPage() {
  const [activeCategory, setActiveCategory] = useState("All Templates");

  const counts = useMemo(() => {
    const map = { "All Templates": premiumKits.length };
    TEMPLATE_CATEGORIES.forEach((cat) => {
      if (cat !== "All Templates") {
        map[cat] = premiumKits.filter((k) => k.category === cat).length;
      }
    });
    return map;
  }, []);

  const filteredKits = useMemo(() => {
    if (activeCategory === "All Templates") return premiumKits;
    return premiumKits.filter((k) => k.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen w-full bg-[#E4E2DF] text-[#1A1A1A]">
      <TemplatesHeader
        categories={TEMPLATE_CATEGORIES}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        counts={counts}
      />

      {/* Templates Grid */}
      <section className="max-w-[1440px] mx-auto py-14 sm:py-20 px-5 sm:px-10 lg:px-14">
        {filteredKits.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredKits.map((kit, idx) => (
              <TemplateCard key={kit.id} kit={kit} index={idx} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-12 text-center space-y-3">
            <span className="inline-block rounded-lg bg-[#1A1A1A] px-3 py-1 font-pixel text-[10px] uppercase text-[#F98B1D]">
              IN DEVELOPMENT
            </span>
            <h3 className="text-xl font-bold text-[#1A1A1A]">
              New {activeCategory} Templates Dropping Soon
            </h3>
            <p className="text-xs sm:text-sm text-[#1A1A1A]/70 max-w-md mx-auto">
              We are packaging new React &amp; Tailwind starter kits in this
              category. Switch back to &ldquo;All Templates&rdquo; to explore
              available releases.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All Templates")}
              className="mt-2 rounded-xl bg-[#F98B1D] px-4 py-2.5 font-pixel text-[10px] uppercase tracking-wider text-[#1A1A1A] cursor-pointer">
              VIEW ALL TEMPLATES
            </button>
          </div>
        )}
      </section>

      <TemplateLicenseBar />
    </main>
  );
}
