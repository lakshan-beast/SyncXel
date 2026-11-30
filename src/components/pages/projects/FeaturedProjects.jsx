// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { HiArrowUpRight, HiOutlineSparkles } from "react-icons/hi2";

// export default function FeaturedProject({ project }) {
//   const shouldReduceMotion = useReducedMotion();

//   if (!project) return null;

//   return (
//     <section className="border-y border-slate-200 bg-slate-50 py-24 dark:border-slate-800 dark:bg-slate-900/50">
//       <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
//           <div>
//             <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
//               <HiOutlineSparkles className="text-base" />
//               Featured Project
//             </div>

//             <h2 className="mt-7 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
//               {project.title}
//             </h2>

//             <p className="mt-3 text-sm font-medium text-blue-600 dark:text-blue-400">
//               {project.subtitle}
//             </p>

//             <p className="mt-6 max-w-xl text-base leading-tight text-slate-600 dark:text-slate-400">
//               {project.description}
//             </p>

//             <div className="mt-7 flex flex-wrap gap-2">
//               {project.stack.map((tech) => (
//                 <span
//                   key={tech}
//                   className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
//                   {tech}
//                 </span>
//               ))}
//             </div>

//             <div className="mt-9 flex flex-wrap gap-3">
//               {project.liveUrl && (
//                 <a
//                   href={project.liveUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
//                   Explore Project
//                   <HiArrowUpRight />
//                 </a>
//               )}

//               {project.caseStudy && (
//                 <Link
//                   to={`/projects/${project.id}`}
//                   className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400">
//                   Read Case Study
//                   <HiArrowUpRight />
//                 </Link>
//               )}
//             </div>
//           </div>

//           <div className="relative">
//             <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/15 to-indigo-500/15 blur-2xl" />

//             <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-indigo-100 p-8 shadow-2xl shadow-slate-900/5 dark:border-slate-700 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950/60 dark:shadow-black/20 sm:p-12">
//               <div className="flex items-center justify-between">
//                 <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
//                   Project Preview
//                 </span>
//                 <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
//               </div>

//               <div className="mt-12 rounded-2xl border border-white/70 bg-white/80 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-slate-950/70 sm:p-8">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
//                     D
//                   </div>
//                   <div>
//                     <p className="font-bold text-slate-900 dark:text-white">
//                       Dream Track
//                     </p>
//                     <p className="text-xs text-slate-500 dark:text-slate-400">
//                       Study Dashboard
//                     </p>
//                   </div>
//                 </div>

//                 <div className="mt-8 grid grid-cols-2 gap-3">
//                   {[
//                     "Study Goals",
//                     "Focus Sessions",
//                     "Progress",
//                     "Analytics",
//                   ].map((item, index) => (
//                     <div
//                       key={item}
//                       className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
//                       <div className="mb-3 h-2 w-8 rounded-full bg-blue-500/40" />
//                       <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
//                         {item}
//                       </p>
//                       <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
//                         <div
//                           className="h-full rounded-full bg-blue-500"
//                           style={{ width: `${35 + index * 15}%` }}
//                         />
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
//                   <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
//                     Weekly Progress
//                   </p>
//                   <div className="mt-4 flex h-16 items-end gap-2">
//                     {[35, 65, 45, 85, 55, 95, 70].map((height, index) => (
//                       <div
//                         key={index}
//                         className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600 to-indigo-400"
//                         style={{ height: `${height}%` }}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiArrowUpRight,
  HiOutlineSparkles,
  HiOutlineBookOpen,
} from "react-icons/hi2";

export default function FeaturedProject({ project }) {
  const shouldReduceMotion = useReducedMotion();

  if (!project) return null;

  const previewImage = project.image || project.previewImg;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[24px] border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.09] via-[#0B0B0E] to-[#0B0B0E] p-6 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.9)] sm:p-8 lg:p-10">
      {/* Top 1px Specular Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />

      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Details */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
            <HiOutlineSparkles className="h-3.5 w-3.5" />
            Featured Build
          </div>

          <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
            {project.title}
          </h2>

          <p className="mt-1.5 font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
            {project.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
            {project.description}
          </p>

          {Array.isArray(project.stack) && project.stack.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-[#070709] px-3 py-1.5 font-mono text-[11px] text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-400 px-5 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] transition-all hover:-translate-y-0.5 hover:bg-emerald-300">
                View Project
                <HiArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
            )}

            {project.caseStudy && (
              <Link
                to={`/projects/${project.id}`}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-[#070709] px-5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300">
                <HiOutlineBookOpen className="h-4 w-4 text-emerald-400" />
                Read Case Study
              </Link>
            )}
          </div>
        </div>

        {/* Right Showcase Visual */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070709]">
            {previewImage ? (
              <img
                src={previewImage}
                alt={project.title}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 font-heading text-sm font-bold text-emerald-300">
                      {project.title?.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {project.title}
                      </p>
                      <p className="font-mono text-[10px] text-zinc-500">
                        {project.category}
                      </p>
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {[
                    "Architecture",
                    "Motion UI",
                    "Responsive",
                    "Performance",
                  ].map((metric, idx) => (
                    <div
                      key={metric}
                      className="rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-3.5">
                      <p className="font-mono text-[10px] text-zinc-500">
                        0{idx + 1}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-zinc-200">
                        {metric}
                      </p>
                      <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-emerald-400"
                          style={{ width: `${70 + idx * 9}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
