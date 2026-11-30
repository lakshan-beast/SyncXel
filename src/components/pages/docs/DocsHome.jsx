// import {
//   HiOutlineArrowRight,
//   HiOutlineBookOpen,
//   HiOutlineCommandLine,
//   HiOutlineCube,
//   HiOutlineSparkles,
// } from "react-icons/hi2";
// import { docsPopularGuides } from "../../../data/docsNavigation";

// const levelStyles = {
//   Beginner:
//     "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
//   Intermediate:
//     "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
//   Advanced: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
// };

// export default function DocsHome({ categories, onCategory, onGuide }) {
//   const popularGuides = docsPopularGuides
//     .map((item) => {
//       const category = categories.find(
//         (category) => category.id === item.categoryId,
//       );

//       const guide = category?.guides.find((guide) => guide.id === item.guideId);

//       return category && guide ? { category, guide } : null;
//     })
//     .filter(Boolean);

//   const featuredCategories = categories.filter((category) =>
//     [
//       "quick-start",
//       "products",
//       "integrations",
//       "vercel",
//       "troubleshooting",
//       "git",
//     ].includes(category.id),
//   );

//   return (
//     <div>
//       <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 p-7 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-blue-950/30 sm:p-10">
//         <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-24 right-24 h-52 w-52 rounded-full bg-indigo-500/10 blur-3xl" />

//         <div className="relative max-w-2xl">
//           <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700 dark:border-blue-500/20 dark:bg-slate-900/80 dark:text-blue-400">
//             <HiOutlineSparkles className="h-3.5 w-3.5" />
//             SyncXel Developer Resources
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
//             Developer Guides.
//             <span className="block text-blue-600 dark:text-blue-400">
//               Build with confidence.
//             </span>
//           </h1>

//           <p className="mt-5 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
//             Explore practical guides, setup instructions and development
//             resources to help you build, customize and deploy your projects with
//             confidence.
//           </p>

//           <div className="mt-7 flex flex-wrap gap-3">
//             <button
//               type="button"
//               onClick={() => onCategory("quick-start")}
//               className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">
//               Start Learning
//               <HiOutlineArrowRight className="h-4 w-4" />
//             </button>

//             <button
//               type="button"
//               onClick={() => onCategory("products")}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
//               Product Guides
//             </button>
//           </div>
//         </div>

//         <div className="relative mt-10 grid grid-cols-3 gap-3 border-t border-slate-200/80 pt-6 dark:border-slate-800 sm:max-w-lg">
//           <div>
//             <p className="text-2xl font-bold text-slate-900 dark:text-white">
//               {categories.length}
//             </p>
//             <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
//               Categories
//             </p>
//           </div>
//           <div>
//             <p className="text-2xl font-bold text-slate-900 dark:text-white">
//               {categories.reduce(
//                 (total, category) => total + category.guides.length,
//                 0,
//               )}
//             </p>
//             <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
//               Guide Topics
//             </p>
//           </div>
//           <div>
//             <p className="text-2xl font-bold text-slate-900 dark:text-white">
//               3
//             </p>
//             <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
//               Skill Levels
//             </p>
//           </div>
//         </div>
//       </div>

//       <section className="mt-12">
//         <div className="mb-5 flex items-end justify-between gap-4">
//           <div>
//             <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
//               Explore
//             </p>
//             <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
//               Browse by Category
//             </h2>
//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               Find the resources you need for your next project.
//             </p>
//           </div>
//           <span className="hidden text-xs text-slate-400 sm:block">
//             {categories.length} categories
//           </span>
//         </div>

//         <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
//           {featuredCategories.map((category) => {
//             const Icon = category.icon;

//             return (
//               <button
//                 key={category.id}
//                 type="button"
//                 onClick={() => onCategory(category.id)}
//                 className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-blue-500/40 dark:hover:shadow-black/20">
//                 <div className="flex items-center justify-between">
//                   <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
//                     <Icon className="h-5 w-5" />
//                   </span>
//                   <HiOutlineArrowRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-500" />
//                 </div>

//                 <h3 className="mt-5 text-sm font-bold">{category.label}</h3>
//                 <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500 dark:text-slate-400">
//                   {category.description}
//                 </p>
//                 <p className="mt-4 text-[11px] font-semibold text-slate-400">
//                   {category.guides.length} guides
//                 </p>
//               </button>
//             );
//           })}
//         </div>
//       </section>

//       <section className="mt-12">
//         <div className="mb-5">
//           <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
//             Start here
//           </p>
//           <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
//             Popular Guides
//           </h2>
//         </div>

//         <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/40">
//           {popularGuides.map(({ category, guide }) => (
//             <button
//               key={guide.id}
//               type="button"
//               onClick={() => onGuide(category.id, guide.id)}
//               className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60 sm:p-5">
//               <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
//                 <HiOutlineBookOpen className="h-5 w-5" />
//               </span>

//               <span className="min-w-0 flex-1">
//                 <span className="block text-sm font-semibold">
//                   {guide.title}
//                 </span>
//                 <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
//                   {category.label}
//                 </span>
//               </span>

//               <span
//                 className={`hidden rounded-full px-2.5 py-1 text-[10px] font-semibold sm:inline-flex ${
//                   levelStyles[guide.level]
//                 }`}>
//                 {guide.level}
//               </span>

//               <HiOutlineArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
//             </button>
//           ))}
//         </div>
//       </section>

//       <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:p-8">
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div className="flex items-start gap-4">
//             <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
//               <HiOutlineCommandLine className="h-5 w-5" />
//             </span>
//             <div>
//               <h3 className="text-sm font-bold">
//                 Working with a SyncXel product?
//               </h3>
//               <p className="mt-1 max-w-lg text-xs leading-6 text-slate-500 dark:text-slate-400">
//                 Explore dedicated installation, customization and deployment
//                 guides for your purchased UI Packs and Full Templates.
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() => onCategory("products")}
//             className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400">
//             Explore Product Guides
//             <HiOutlineArrowRight className="h-4 w-4" />
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// }

import React from "react";
import {
  HiOutlineArrowRight,
  HiOutlineBookOpen,
  HiOutlineCommandLine,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { docsPopularGuides } from "../../../data/docsNavigation";

const levelStyles = {
  Beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Advanced: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

export default function DocsHome({ categories, onCategory, onGuide }) {
  const popularGuides = docsPopularGuides
    .map((item) => {
      const category = categories.find((cat) => cat.id === item.categoryId);
      const guide = category?.guides.find((g) => g.id === item.guideId);
      return category && guide ? { category, guide } : null;
    })
    .filter(Boolean);

  const featuredCategories = categories.filter((category) =>
    [
      "quick-start",
      "products",
      "integrations",
      "vercel",
      "troubleshooting",
      "git",
    ].includes(category.id),
  );

  const displayCategories =
    featuredCategories.length > 0 ? featuredCategories : categories;

  return (
    <div className="pb-16">
      {/* Studio Docs Hero Card */}
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0B0B0E] p-7 sm:p-10">
        {/* Top 1px Specular Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
        />

        {/* Ambient Emerald Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-emerald-500/[0.13] blur-[95px]"
        />

        <div className="relative max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
            <HiOutlineSparkles className="h-3.5 w-3.5" />
            Syncxel Studio Knowledge Hub
          </div>

          <h1 className="font-heading text-3xl font-bold leading-[1.05] tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
            Developer Guides.
            <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              Build with confidence.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
            Explore practical guides, setup instructions, and architecture
            references to install, customize, and deploy your projects smoothly.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onCategory("quick-start")}
              className="group inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-400 px-5 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] transition-all hover:-translate-y-0.5 hover:bg-emerald-300">
              Start Learning
              <HiOutlineArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onCategory("products")}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-[#070709] px-5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300">
              Product Guides
            </button>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="relative mt-9 grid grid-cols-3 gap-4 border-t border-white/[0.07] pt-6 sm:max-w-md">
          <div>
            <p className="font-heading text-2xl font-bold text-[#FAFAFA]">
              {categories.length}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Categories
            </p>
          </div>
          <div>
            <p className="font-heading text-2xl font-bold text-emerald-400">
              {categories.reduce(
                (total, category) => total + category.guides.length,
                0,
              )}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Guide Topics
            </p>
          </div>
          <div>
            <p className="font-heading text-2xl font-bold text-[#FAFAFA]">3</p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Skill Levels
            </p>
          </div>
        </div>
      </div>

      {/* Browse by Category Bento Grid */}
      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
              // Explore
            </p>
            <h2 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
              Browse by Category
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-zinc-500 sm:block">
            {categories.length} categories
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {displayCategories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategory(category.id)}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#0F0F14]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-400 group-hover:text-[#050507]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <HiOutlineArrowRight className="h-4 w-4 text-zinc-600 transition-all group-hover:translate-x-1 group-hover:text-emerald-400" />
                  </div>

                  <h3 className="mt-4 font-heading text-sm font-bold text-[#FAFAFA]">
                    {category.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {category.description}
                  </p>
                </div>

                <p className="mt-4 font-mono text-[11px] font-medium text-zinc-500 group-hover:text-emerald-400/80">
                  {category.guides.length}{" "}
                  {category.guides.length === 1 ? "guide" : "guides"}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Popular Guides List */}
      {popularGuides.length > 0 && (
        <section className="mt-12">
          <div className="mb-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
              // Start Here
            </p>
            <h2 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
              Popular Guides
            </h2>
          </div>

          <div className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]">
            {popularGuides.map(({ category, guide }) => (
              <button
                key={guide.id}
                type="button"
                onClick={() => onGuide(category.id, guide.id)}
                className="group flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-white/[0.03] sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-[#070709] text-zinc-400 transition-colors group-hover:border-emerald-500/30 group-hover:text-emerald-400">
                  <HiOutlineBookOpen className="h-4 w-4" />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[#FAFAFA] group-hover:text-emerald-300">
                    {guide.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">
                    {category.label}
                  </span>
                </span>

                <span
                  className={`hidden rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold sm:inline-flex ${
                    levelStyles[guide.level] || levelStyles.Beginner
                  }`}>
                  {guide.level}
                </span>

                <HiOutlineArrowRight className="h-4 w-4 shrink-0 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-400" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Product Guides Callout Banner */}
      <section className="mt-12 rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/[0.08] via-[#0B0B0E] to-[#0B0B0E] p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
              <HiOutlineCommandLine className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-bold text-[#FAFAFA]">
                Working with a Syncxel Studio product?
              </h3>
              <p className="mt-1 max-w-lg text-xs leading-relaxed text-[#A1A1AA]">
                Explore dedicated installation, customization, and deployment
                guides for Pro UI Packs and Full Templates.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onCategory("products")}
            className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-emerald-400 transition-colors hover:text-emerald-300">
            Explore Product Guides
            <HiOutlineArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
