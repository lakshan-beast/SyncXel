// import { Link, useParams } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiArrowLeft,
//   HiArrowUpRight,
//   HiOutlineCheckCircle,
//   HiOutlineLightBulb,
// } from "react-icons/hi2";

// import { projects } from "../../../data/projectsData";

// export default function CaseStudyPage() {
//   const { projectId } = useParams();
//   const shouldReduceMotion = useReducedMotion();

//   const project = projects.find(
//     (item) => item.id === projectId && item.caseStudy,
//   );

//   if (!project) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-white px-5 text-center dark:bg-slate-950">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
//             Case Study Not Found
//           </h1>
//           <p className="mt-3 text-slate-500 dark:text-slate-400">
//             This project does not have a case study available.
//           </p>
//           <Link
//             to="/projects"
//             className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
//             <HiArrowLeft />
//             Back to Projects
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   const study = project.caseStudy;

//   const sections = [
//     {
//       number: "01",
//       title: "The Problem",
//       content: study.problem,
//     },
//     {
//       number: "02",
//       title: "The Solution",
//       content: study.solution,
//     },
//     {
//       number: "03",
//       title: "Design & Development",
//       content: study.process,
//     },
//     {
//       number: "04",
//       title: "The Outcome",
//       content: study.outcome,
//     },
//   ];

//   return (
//     <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
//       {/* Header */}
//       <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
//         <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

//         <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
//           <Link
//             to="/projects"
//             className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
//             <HiArrowLeft />
//             Back to Projects
//           </Link>

//           <motion.div
//             initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="mt-12">
//             <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
//               Project Case Study
//             </span>

//             <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
//               {project.subtitle}
//             </p>

//             <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
//               {project.title}
//             </h1>

//             <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-400">
//               {project.description}
//             </p>

//             <div className="mt-8 flex flex-wrap gap-2">
//               {project.stack.map((tech) => (
//                 <span
//                   key={tech}
//                   className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
//                   {tech}
//                 </span>
//               ))}
//             </div>

//             {project.liveUrl && (
//               <a
//                 href={project.liveUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700">
//                 Visit Live Project
//                 <HiArrowUpRight />
//               </a>
//             )}
//           </motion.div>
//         </div>
//       </section>

//       {/* Overview */}
//       <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
//         <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
//               Project Overview
//             </p>
//             <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//               About the project
//             </h2>
//           </div>

//           <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
//             {study.overview}
//           </p>
//         </div>
//       </section>

//       {/* Process sections */}
//       <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/50">
//         <div className="mx-auto max-w-5xl space-y-14 px-5 sm:px-8">
//           {sections.map((section, index) => (
//             <motion.div
//               key={section.number}
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.05 }}
//               className="grid gap-5 md:grid-cols-[100px_1fr] md:gap-12">
//               <span className="text-3xl font-bold text-blue-600/40 dark:text-blue-400/40">
//                 {section.number}
//               </span>

//               <div>
//                 <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
//                   {section.title}
//                 </h2>
//                 <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-400">
//                   {section.content}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* Key Features */}
//       <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
//         <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
//               What It Includes
//             </p>
//             <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//               Key Features
//             </h2>
//           </div>

//           <div className="space-y-4">
//             {study.features.map((feature) => (
//               <div key={feature} className="flex items-start gap-3">
//                 <HiOutlineCheckCircle className="mt-1 shrink-0 text-xl text-blue-600 dark:text-blue-400" />
//                 <p className="text-base leading-7 text-slate-600 dark:text-slate-400">
//                   {feature}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Bottom CTA */}
//       <section className="border-t border-slate-200 bg-white px-5 py-16 dark:border-slate-800 dark:bg-slate-950 sm:px-8">
//         <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
//           <div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
//               <HiOutlineLightBulb />
//               Explore More
//             </div>
//             <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//               Interested in this project?
//             </h2>
//             <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//               Explore the live project or discover more work.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-3">
//             {project.liveUrl && (
//               <a
//                 href={project.liveUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
//                 Live Project
//                 <HiArrowUpRight />
//               </a>
//             )}

//             <Link
//               to="/projects"
//               className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400">
//               All Projects
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// import { Link, useParams } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiArrowLeft,
//   HiArrowUpRight,
//   HiOutlineCheckCircle,
//   HiOutlineLightBulb,
// } from "react-icons/hi2";

// import { projects } from "../../../data/projectsData";
// import SEO from "../../common/SEO";

// export default function CaseStudyPage() {
//   const { projectId } = useParams();
//   const shouldReduceMotion = useReducedMotion();

//   const project = projects.find(
//     (item) => item.id === projectId && item.caseStudy,
//   );

//   if (!project) {
//     return (
//       <>
//         <SEO
//           title="Case Study Not Found | SyncXel"
//           description="The requested project case study could not be found."
//           path={`/projects/${projectId || ""}`}
//         />

//         <main className="flex min-h-screen items-center justify-center bg-white px-5 text-center dark:bg-slate-950">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
//               Case Study Not Found
//             </h1>
//             <p className="mt-3 text-slate-500 dark:text-slate-400">
//               This project does not have a case study available.
//             </p>
//             <Link
//               to="/projects"
//               className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
//               <HiArrowLeft />
//               Back to Projects
//             </Link>
//           </div>
//         </main>
//       </>
//     );
//   }

//   const study = project.caseStudy;

//   const seoDescription =
//     study.overview.length > 155
//       ? `${study.overview.slice(0, 152).trimEnd()}...`
//       : study.overview;

//   const sections = [
//     {
//       number: "01",
//       title: "The Problem",
//       content: study.problem,
//     },
//     {
//       number: "02",
//       title: "The Solution",
//       content: study.solution,
//     },
//     {
//       number: "03",
//       title: "Design & Development",
//       content: study.process,
//     },
//     {
//       number: "04",
//       title: "The Outcome",
//       content: study.outcome,
//     },
//   ];

//   return (
//     <>
//       <SEO
//         title={`${project.title} - ${project.subtitle} Case Study | SyncXel`}
//         description={seoDescription}
//         path={`/projects/${project.id}`}
//         type="article"
//       />

//       <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
//         {/* Header */}
//         <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
//           <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

//           <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
//             <Link
//               to="/projects"
//               className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400">
//               <HiArrowLeft />
//               Back to Projects
//             </Link>

//             <motion.div
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//               className="mt-12">
//               <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
//                 Project Case Study
//               </span>

//               <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
//                 {project.subtitle}
//               </p>

//               <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
//                 {project.title}
//               </h1>

//               <p className="mt-4 max-w-3xl text-base leading-tight text-slate-600 sm:text-lg dark:text-slate-400">
//                 {project.description}
//               </p>

//               <div className="mt-4 flex flex-wrap gap-2">
//                 {project.stack.map((tech) => (
//                   <span
//                     key={tech}
//                     className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
//                     {tech}
//                   </span>
//                 ))}
//               </div>

//               {project.liveUrl && (
//                 <a
//                   href={project.liveUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700">
//                   Visit Live Project
//                   <HiArrowUpRight />
//                 </a>
//               )}
//             </motion.div>
//           </div>
//         </section>

//         {/* Overview */}
//         <section className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
//           <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
//             <div>
//               <p className="text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
//                 Project Overview
//               </p>
//               <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//                 About the project
//               </h2>
//             </div>

//             <p className="text-base leading-tight text-slate-600 dark:text-slate-400">
//               {study.overview}
//             </p>
//           </div>
//         </section>

//         {/* Process sections */}
//         <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/50">
//           <div className="mx-auto max-w-5xl space-y-14 px-5 sm:px-8">
//             {sections.map((section, index) => (
//               <motion.div
//                 key={section.number}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.05 }}
//                 className="grid gap-5 md:grid-cols-[100px_1fr] md:gap-12">
//                 <span className="text-3xl font-bold text-blue-600/40 dark:text-blue-400/40">
//                   {section.number}
//                 </span>

//                 <div>
//                   <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
//                     {section.title}
//                   </h2>
//                   <p className="mt-4 text-base leading-tight text-slate-600 dark:text-slate-400">
//                     {section.content}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* Key Features */}
//         <section className="mx-auto max-w-5xl py-12">
//           <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
//             <div>
//               <p className="text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
//                 What It Includes
//               </p>
//               <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//                 Key Features
//               </h2>
//             </div>

//             <div className="space-y-1.5">
//               {study.features.map((feature) => (
//                 <div key={feature} className="flex items-start gap-3">
//                   <HiOutlineCheckCircle className="mt-1 shrink-0 text-xl text-blue-600 dark:text-blue-400" />
//                   <p className="text-base leading-7 text-slate-600 dark:text-slate-400">
//                     {feature}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Bottom CTA */}
//         <section className="border-t border-slate-200 bg-white px-5 py-6 dark:border-slate-800 dark:bg-slate-950 sm:px-8">
//           <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
//             <div>
//               <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
//                 <HiOutlineLightBulb />
//                 Explore More
//               </div>
//               <h2 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//                 Interested in this project?
//               </h2>
//               <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
//                 Explore the live project or discover more work.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               {project.liveUrl && (
//                 <a
//                   href={project.liveUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
//                   Live Project
//                   <HiArrowUpRight />
//                 </a>
//               )}

//               <Link
//                 to="/projects"
//                 className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400">
//                 All Projects
//               </Link>
//             </div>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }

// import React from "react";
// import { Link, useParams } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiArrowLeft,
//   HiArrowUpRight,
//   HiOutlineCheckCircle,
//   HiOutlineLightBulb,
// } from "react-icons/hi2";

// import { projects } from "../../../data/projectsData";
// import SEO from "../../common/SEO";

// export default function CaseStudyPage() {
//   const { projectId } = useParams();
//   const shouldReduceMotion = useReducedMotion();

//   const project = projects.find(
//     (item) => item.id === projectId && item.caseStudy,
//   );

//   if (!project) {
//     return (
//       <>
//         <SEO
//           title="Case Study Not Found | Syncxel Studio"
//           description="The requested project case study could not be found."
//           path={`/projects/${projectId || ""}`}
//         />

//         <main className="flex min-h-screen items-center justify-center bg-[#050507] px-5 text-center text-[#FAFAFA]">
//           <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-8">
//             <h1 className="font-heading text-2xl font-bold text-[#FAFAFA] sm:text-3xl">
//               Case Study Not Found
//             </h1>
//             <p className="mt-2.5 text-sm text-[#A1A1AA]">
//               This project does not have a published case study yet.
//             </p>
//             <Link
//               to="/projects"
//               className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-xs font-bold text-[#050507] transition hover:bg-emerald-300">
//               <HiArrowLeft className="h-4 w-4" />
//               Back to Projects
//             </Link>
//           </div>
//         </main>
//       </>
//     );
//   }

//   const study = project.caseStudy;

//   const seoDescription =
//     study.overview.length > 155
//       ? `${study.overview.slice(0, 152).trimEnd()}...`
//       : study.overview;

//   const sections = [
//     {
//       number: "01",
//       title: "The Problem",
//       content: study.problem,
//     },
//     {
//       number: "02",
//       title: "The Solution",
//       content: study.solution,
//     },
//     {
//       number: "03",
//       title: "Design & Development",
//       content: study.process,
//     },
//     {
//       number: "04",
//       title: "The Outcome",
//       content: study.outcome,
//     },
//   ];

//   return (
//     <>
//       <SEO
//         title={`${project.title} — Case Study | Syncxel Studio`}
//         description={seoDescription}
//         path={`/projects/${project.id}`}
//         type="article"
//       />

//       <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
//         {/* Architectural Grid */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_50%_at_50%_0%,#000_50%,transparent_100%)]"
//         />

//         {/* Top Emerald Aurora Beam */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.14] blur-[130px]"
//         />

//         {/* Header */}
//         <section className="border-b border-white/[0.08] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-10">
//           <div className="mx-auto max-w-5xl">
//             <Link
//               to="/projects"
//               className="inline-flex items-center gap-2 font-mono text-xs font-medium text-zinc-400 transition-colors hover:text-emerald-400">
//               <HiArrowLeft className="h-3.5 w-3.5" />
//               Back to Projects
//             </Link>

//             <motion.div
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.55 }}
//               className="mt-8">
//               <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
//                 Project Case Study
//               </span>

//               <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
//                 {project.subtitle}
//               </p>

//               <h1 className="mt-2 font-heading text-4xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-6xl">
//                 {project.title}
//               </h1>

//               <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//                 {project.description}
//               </p>

//               {Array.isArray(project.stack) && project.stack.length > 0 && (
//                 <div className="mt-6 flex flex-wrap gap-2">
//                   {project.stack.map((tech) => (
//                     <span
//                       key={tech}
//                       className="rounded-lg border border-white/[0.08] bg-[#0B0B0E] px-3 py-1.5 font-mono text-xs text-zinc-300">
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//               )}

//               {project.liveUrl && (
//                 <a
//                   href={project.liveUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-400 px-6 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] transition-all hover:-translate-y-0.5 hover:bg-emerald-300">
//                   Visit Live Project
//                   <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </a>
//               )}
//             </motion.div>
//           </div>
//         </section>

//         {/* Overview */}
//         <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
//           <div className="grid gap-8 md:grid-cols-[0.65fr_1.35fr] md:gap-14">
//             <div>
//               <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
//                 // Overview
//               </p>
//               <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA]">
//                 About the project
//               </h2>
//             </div>

//             <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//               {study.overview}
//             </p>
//           </div>
//         </section>

//         {/* 01 - 04 Process Sections */}
//         <section className="border-y border-white/[0.07] bg-[#08080B] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
//           <div className="mx-auto max-w-5xl space-y-12">
//             {sections.map((section, index) => (
//               <motion.div
//                 key={section.number}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.05 }}
//                 className="grid gap-4 rounded-2xl border border-white/[0.07] bg-[#0B0B0E] p-6 sm:p-8 md:grid-cols-[80px_1fr] md:gap-8">
//                 <span className="font-heading text-2xl font-bold text-emerald-400/70 sm:text-3xl">
//                   {section.number}
//                 </span>

//                 <div>
//                   <h2 className="font-heading text-xl font-bold text-[#FAFAFA] sm:text-2xl">
//                     {section.title}
//                   </h2>
//                   <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//                     {section.content}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </section>

//         {/* Key Features */}
//         {Array.isArray(study.features) && study.features.length > 0 && (
//           <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
//             <div className="grid gap-8 md:grid-cols-[0.65fr_1.35fr] md:gap-14">
//               <div>
//                 <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
//                   // Deliverables
//                 </p>
//                 <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA]">
//                   Key Features
//                 </h2>
//               </div>

//               <div className="space-y-3">
//                 {study.features.map((feature) => (
//                   <div
//                     key={feature}
//                     className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#0B0B0E] p-4">
//                     <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
//                     <p className="text-sm leading-relaxed text-zinc-300">
//                       {feature}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Bottom CTA */}
//         <section className="border-t border-white/[0.07] px-5 py-14 sm:px-8 lg:px-10">
//           <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 sm:flex-row sm:items-center sm:p-8">
//             <div>
//               <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
//                 <HiOutlineLightBulb className="h-4 w-4" />
//                 Explore More
//               </div>
//               <h2 className="mt-2 font-heading text-2xl font-bold text-[#FAFAFA]">
//                 Interested in this build?
//               </h2>
//               <p className="mt-1 text-xs text-[#A1A1AA] sm:text-sm">
//                 Launch the live version or explore more studio work.
//               </p>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               {project.liveUrl && (
//                 <a
//                   href={project.liveUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-400 px-5 text-xs font-bold text-[#050507] transition hover:bg-emerald-300">
//                   Live Project
//                   <HiArrowUpRight className="h-3.5 w-3.5" />
//                 </a>
//               )}

//               <Link
//                 to="/projects"
//                 className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-[#070709] px-5 text-xs font-semibold text-zinc-200 transition hover:border-emerald-500/40 hover:text-emerald-300">
//                 All Projects
//               </Link>
//             </div>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuX,
  LuArrowUpRight,
  LuBadgeCheck,
  LuCheck,
  LuChevronsRight,
} from "react-icons/lu";

export default function CaseStudyDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  const cs = project?.caseStudy;

  return (
    <AnimatePresence>
      {project && cs && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex justify-end">
          {/* Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1A1A1A]/50 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#E4E2DF] text-[#1A1A1A] border-l border-[#1A1A1A]/15 shadow-2xl flex flex-col justify-between overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-[#1A1A1A]/10 bg-[#F3F1ED]/95 backdrop-blur-xs px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#1A1A1A] text-[#F98B1D]">
                    CASE STUDY // ARCHITECTURE
                  </span>
                  {project.clientApproved && (
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-600/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-900">
                      <LuBadgeCheck className="w-3 h-3 text-emerald-700" />
                      CLIENT APPROVED
                    </span>
                  )}
                </div>

                <h2
                  id="case-study-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A]">
                  {project.title}
                </h2>
                <p className="text-xs font-mono text-[#1A1A1A]/65">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1A1A1A] hover:bg-[#F98B1D] text-white hover:text-[#1A1A1A] transition-colors cursor-pointer">
                <LuX className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6 flex-1">
              {/* Overview */}
              <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F3F1ED] p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F98B1D] block mb-2">
                  01 // OVERVIEW
                </span>
                <p className="text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/85">
                  {cs.overview}
                </p>
              </div>

              {/* Problem & Solution Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F3F1ED] p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 block mb-2">
                    02 // THE CHALLENGE
                  </span>
                  <p className="text-xs leading-relaxed text-[#1A1A1A]/80">
                    {cs.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F3F1ED] p-5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F98B1D] block mb-2">
                    03 // STUDIO SOLUTION
                  </span>
                  <p className="text-xs leading-relaxed text-[#1A1A1A]/80">
                    {cs.solution}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F3F1ED] p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 block mb-3">
                  04 // DELIVERED FEATURES
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cs.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs font-semibold text-[#1A1A1A]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#1A1A1A] text-[#F98B1D]">
                        <LuCheck className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Process & Outcome */}
              <div className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F3F1ED] p-5 space-y-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A]/60 block mb-1.5">
                    05 // ENGINEERING PROCESS
                  </span>
                  <p className="text-xs leading-relaxed text-[#1A1A1A]/80">
                    {cs.process}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#1A1A1A]/10">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#F98B1D] block mb-1.5">
                    06 // OUTCOME
                  </span>
                  <p className="text-xs font-medium leading-relaxed text-[#1A1A1A]">
                    {cs.outcome}
                  </p>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Footer Actions */}
            <div className="sticky bottom-0 z-20 border-t border-[#1A1A1A]/12 bg-[#DCD9D3] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1A1A1A]/15 bg-[#F3F1ED] hover:bg-white px-4 py-2.5 text-xs font-bold text-[#1A1A1A] transition-colors">
                  <span>Open Live Site</span>
                  <LuArrowUpRight className="w-4 h-4 text-[#F98B1D]" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#1A1A1A]/65">
                  Want something similar built for you?
                </span>
              )}

              <Link
                to={`/contact?option=${
                  project.isDemo ? "live-demo" : "custom-vision"
                }&ref=${encodeURIComponent(project.title)}`}
                onClick={onClose}
                className="group inline-flex items-center gap-5 rounded-3xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[10px] uppercase tracking-wider pl-6 pr-1.5 py-1.5 transition-colors">
                <span>BUILD SIMILAR PROJECT</span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#1A1A1A]">
                  <LuChevronsRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
