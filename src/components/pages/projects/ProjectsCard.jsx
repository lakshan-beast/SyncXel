// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowUpRight,
//   HiOutlineLockClosed,
//   HiOutlineGlobeAlt,
//   HiOutlineBookOpen,
// } from "react-icons/hi2";

// const categoryStyles = {
//   "Client Projects":
//     "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300",
//   "Concept Projects":
//     "bg-amber-50 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300",
//   "Personal Projects":
//     "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
// };

// export default function ProjectCard({ project, index = 0 }) {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <motion.article
//       initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.45, delay: index * 0.06 }}
//       className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/20">
//       {/* Project visual */}
//       <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950/50">
//         <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-blue-500/10" />
//         <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full border border-indigo-500/10" />

//         <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/70 bg-white/70 text-3xl font-bold text-blue-600 shadow-xl shadow-blue-900/5 backdrop-blur dark:border-white/10 dark:bg-slate-800/80 dark:text-blue-400">
//           {project.title.charAt(0)}
//         </div>

//         <div className="absolute left-5 top-5">
//           <span
//             className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${categoryStyles[project.category]}`}>
//             {project.category}
//           </span>
//         </div>

//         {project.status === "private" && (
//           <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-slate-600 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-300">
//             <HiOutlineLockClosed />
//             Private
//           </div>
//         )}

//         {project.status === "concept" && (
//           <div className="absolute right-5 top-5 rounded-full border border-amber-200 bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-amber-700 backdrop-blur dark:border-amber-400/20 dark:bg-slate-900/90 dark:text-amber-300">
//             Concept
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="flex flex-1 flex-col p-6 sm:p-7">
//         <div className="mb-3">
//           <p className="text-xs font-medium uppercase tracking-[0.15em] text-blue-600 dark:text-blue-400">
//             {project.subtitle}
//           </p>

//           <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
//             {project.title}
//           </h3>
//         </div>

//         <p className="flex-1 text-sm leading-tight text-slate-600 dark:text-slate-400">
//           {project.description}
//         </p>

//         {/* Technologies */}
//         <div className="mt-6 flex flex-wrap gap-2">
//           {project.stack.map((tech) => (
//             <span
//               key={tech}
//               className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
//               {tech}
//             </span>
//           ))}
//         </div>

//         {/* Actions */}
//         <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
//           {project.liveUrl && (
//             <a
//               href={project.liveUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
//               Live Preview
//               <HiArrowUpRight className="text-base" />
//             </a>
//           )}

//           {project.status === "private" && (
//             <span className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
//               <HiOutlineLockClosed />
//               Private Project
//             </span>
//           )}

//           {project.category === "Personal Projects" && (
//             <Link
//               to={`/projects/${project.id}`}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400  ">
//               <HiOutlineBookOpen />
//               Case Study
//             </Link>
//           )}

//           {/* {project.caseStudy && (
//             <Link
//               to={`/projects/${project.id}`}
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400">
//               <HiOutlineBookOpen />
//               Case Study
//             </Link>
//           )} */}

//         </div>
//       </div>
//     </motion.article>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowUpRight,
//   HiOutlineLockClosed,
//   HiOutlineBookOpen,
// } from "react-icons/hi2";

// const categoryStyles = {
//   "Client Projects": "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
//   "Concept Projects": "border-amber-500/30 bg-amber-500/15 text-amber-300",
//   "Personal Projects": "border-teal-500/30 bg-teal-500/15 text-teal-300",
// };

// export default function ProjectCard({ project, index = 0 }) {
//   const shouldReduceMotion = useReducedMotion();
//   const previewImage = project.image || project.previewImg;
//   const hasCaseStudy =
//     Boolean(project.caseStudy) || project.category === "Personal Projects";

//   return (
//     <motion.article
//       initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{
//         duration: 0.45,
//         delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
//       }}
//       className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:p-6">
//       {/* Top 1px Specular Highlight */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//       />

//       {/* Project Visual Preview */}
//       <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070709]">
//         {previewImage ? (
//           <img
//             src={previewImage}
//             alt={project.title}
//             loading="lazy"
//             className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
//           />
//         ) : (
//           <div className="relative flex h-full w-full items-center justify-center">
//             {/* Architectural Grid */}
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute h-36 w-36 rounded-full bg-emerald-500/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
//             />

//             {/* Monogram Emblem */}
//             <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/25 bg-[#0D0D12] font-heading text-2xl font-bold text-emerald-400 shadow-[0_0_30px_-5px_rgba(16,185,129,0.35)] transition-transform duration-300 group-hover:scale-105">
//               {project.title?.charAt(0)}
//             </div>
//           </div>
//         )}

//         <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0B0E]/75 to-transparent" />

//         {/* Category Badge */}
//         <div className="absolute left-3.5 top-3.5">
//           <span
//             className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold backdrop-blur-md ${
//               categoryStyles[project.category] ||
//               "border-white/10 bg-[#050507]/80 text-zinc-300"
//             }`}>
//             {project.category}
//           </span>
//         </div>

//         {/* Status Badges */}
//         {project.status === "private" && (
//           <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050507]/85 px-3 py-1 font-mono text-[10px] font-medium text-zinc-300 backdrop-blur-md">
//             <HiOutlineLockClosed className="h-3 w-3 text-zinc-400" />
//             Private
//           </div>
//         )}

//         {project.status === "concept" && (
//           <div className="absolute right-3.5 top-3.5 rounded-full border border-amber-500/30 bg-[#050507]/85 px-3 py-1 font-mono text-[10px] font-semibold text-amber-300 backdrop-blur-md">
//             Concept
//           </div>
//         )}
//       </div>

//       {/* Content */}
//       <div className="flex flex-1 flex-col pt-5">
//         <div>
//           <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
//             {project.subtitle}
//           </p>

//           <h3 className="mt-1.5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA] transition-colors group-hover:text-emerald-300 sm:text-2xl">
//             {project.title}
//           </h3>
//         </div>

//         <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
//           {project.description}
//         </p>

//         {/* Tech Stack */}
//         {Array.isArray(project.stack) && project.stack.length > 0 && (
//           <div className="mt-5 flex flex-wrap gap-1.5">
//             {project.stack.map((tech) => (
//               <span
//                 key={tech}
//                 className="rounded-lg border border-white/[0.07] bg-[#070709] px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-300">
//                 {tech}
//               </span>
//             ))}
//           </div>
//         )}

//         {/* Footer Actions */}
//         <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
//           <div className="flex flex-wrap items-center gap-2.5">
//             {project.liveUrl && (
//               <a
//                 href={project.liveUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group/btn inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 transition-colors hover:text-emerald-300">
//                 <span>View Project</span>
//                 <HiArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
//               </a>
//             )}

//             {project.status === "private" && !project.liveUrl && (
//               <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
//                 <HiOutlineLockClosed className="h-3.5 w-3.5" />
//                 Client Confidential
//               </span>
//             )}
//           </div>

//           {hasCaseStudy && (
//             <Link
//               to={`/projects/${project.id}`}
//               className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#070709] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300">
//               <HiOutlineBookOpen className="h-3.5 w-3.5 text-emerald-400" />
//               Case Study
//             </Link>
//           )}
//         </div>
//       </div>
//     </motion.article>
//   );
// }



import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuBadgeCheck,
  LuFileText,
  LuChevronsRight,
  LuClock,
  LuLock,
} from "react-icons/lu";

export default function ProjectCard({ project, index, onOpenCaseStudy }) {
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim());

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.06 }}
      className={`rounded-2xl border-2 p-8 sm:px-10 flex flex-col justify-between transition-all duration-200 shadow-[0_2px_12px_rgba(26,26,26,0.04)] ${
        project.isDemo
          ? "bg-[#F3F1ED] border-[#F98B1D]/30 hover:border-[#F98B1D]/40"
          : "bg-[#F3F1ED] border-[#1A1A1A]/12 hover:border-[#1A1A1A]/10"
      }`}>
      <div>
        {/* TOP BADGE ROW */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            {/* Category Pill */}
            <span
              className={`rounded-lg px-3.5 py-1 font-mono text-[9px] uppercase tracking-wider ${
                project.isDemo
                  ? "bg-[#F98B1D] text-[#1A1A1A]"
                  : "bg-[#1A1A1A] text-white"
              }`}>
              {project.isDemo ? "LIVE DEMO // OPTION 02" : project.category}
            </span>

            {/* CLIENT APPROVED BADGE */}
            {project.clientApproved && (
              <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-700/25 bg-emerald-600/12 px-3.5 py-1 text-[10px] font-bold uppercase text-emerald-900">
                <LuBadgeCheck className="w-3.5 h-3.5 text-emerald-700" />
                CLIENT APPROVED
              </span>
            )}
          </div>

          {/* Delivery Estimate or Private Build Indicator */}
          {project.deliveryEstimate ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#E4E2DF] px-3.5 py-1 text-[10px] font-bold text-[#1A1A1A]">
              <LuClock className="w-3 h-3 text-[#F98B1D]" />
              {project.deliveryEstimate}
            </span>
          ) : !hasLiveUrl ? (
            <span className="inline-flex items-center gap-3 rounded-lg bg-[#E4E2DF] px-3.5 py-1 text-[10px] font-semibold text-[#1A1A1A]/65">
              <LuLock className="w-3 h-3" />
              CLIENT PRIVATE URL
            </span>
          ) : null}
        </div>

        {/* TITLE & SUBTITLE */}
        <div>
          <p className="py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]/60">
            {project.subtitle}
          </p>
          <h3 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A]">
            {project.title}
          </h3>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
          {project.description}
        </p>

        {/* BUSINESS VALUE HIGHLIGHTS */}
        {project.businessHighlights &&
          project.businessHighlights.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#1A1A1A]/10">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/55 block mb-2">
                KEY CAPABILITIES
              </span>
              <div className="flex flex-wrap gap-2">
                {project.businessHighlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-r-md bg-[#E4E2DF] px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] border-l-3 border-l-[#F98B1D]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

        {/* TECH STACK */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#1A1A1A]/10 bg-white/70 px-3 py-0.5 font-mono text-[10px] font-medium text-[#1A1A1A]/70">
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* BOTTOM ACTION BAR */}
      <div className="mt-3 pt-3 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-x-1 gap-y-1.5">
        {/* Live Demo / Live Site Link */}
        {hasLiveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-3xl bg-[#1A1A1A] hover:bg-[#2E2E2E] text-white px-4.5 py-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors">
            <span>{project.isDemo ? "OPEN LIVE DEMO" : "VISIT LIVE SITE"}</span>
            <LuArrowUpRight className="w-3.5 h-3.5 text-[#F98B1D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}

        {/* Customize Demo CTA (For Option 02 Demos) */}
        {project.isDemo && (
          <Link
            to={`/contact?option=live-demo&ref=${encodeURIComponent(
              project.title,
            )}`}
            className="group inline-flex items-center gap-5 rounded-3xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] pl-4 pr-1.5 py-2 text-[10px] uppercase tracking-wider transition-colors">
            <span>CUSTOMIZE THIS</span>
            <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#1A1A1A]">
              <LuChevronsRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        )}

        {/* Read Case Study Drawer Trigger */}
        {project.caseStudy && (
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-2.5 rounded-3xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-white text-[#1A1A1A] px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ml-auto">
            <LuFileText className="w-3.5 h-3.5 text-[#F98B1D]" />
            <span>Case Study</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}
