// import { projectCategories } from "../../../data/projectsData";
// import { motion } from "framer-motion";

// export default function ProjectsFilters({
//   activeCategory,
//   setActiveCategory,
//   totalProjects,
// }) {
//   return (
//     <div className="mb-10 py-6 flex flex-col gap-6 border-b border-t border-slate-200 pb-7 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between">
//       <div>
//         <p className="text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
//           Explore Our Work
//         </p>

//         <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-300 mt-4">
//           Projects & Experiments
//         </h2>

//         <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-tight mt-4">
//           {totalProjects} projects in this collection
//         </p>
//       </div>

//       <div className="flex flex-wrap gap-2">
//         {projectCategories.map((category) => {
//           const isActive = activeCategory === category;

//           return (
//             <button
//               key={category}
//               onClick={() => setActiveCategory(category)}
//               className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
//                 isActive
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
//                   : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
//               }`}>
//               {category}
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projectCategories } from "../../../data/projectsData";

const fallbackCategories = [
  "All Projects",
  "Client Projects",
  "Concept Projects",
  "Personal Projects",
];

export default function ProjectsFilters({
  activeCategory,
  setActiveCategory,
  totalProjects,
}) {
  const shouldReduceMotion = useReducedMotion();

  const categories =
    Array.isArray(projectCategories) && projectCategories.length > 0
      ? projectCategories
      : fallbackCategories;

  return (
    <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <motion.button
              key={category}
              type="button"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "border-emerald-400 bg-emerald-400 text-[#050507] shadow-[0_0_24px_-6px_rgba(52,211,153,0.6)]"
                  : "border-white/[0.08] bg-[#0B0B0E] text-[#A1A1AA] hover:border-emerald-500/35 hover:text-[#FAFAFA]"
              }`}>
              {category}
            </motion.button>
          );
        })}
      </div>

      {/* Count */}
      <span className="font-mono text-xs text-zinc-500">
        {totalProjects} {totalProjects === 1 ? "project" : "projects"}
      </span>
    </div>
  );
}
