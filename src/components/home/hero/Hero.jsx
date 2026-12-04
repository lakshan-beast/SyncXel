// import React from "react";
// import { motion } from "framer-motion";
// import {
//   HiOutlineSparkles,
//   HiOutlineCodeBracket,
//   HiOutlineArrowRight,
// } from "react-icons/hi2";

// import TechStack from "./TeckStack";

// // --- Framer Motion Variants ---
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       delayChildren: 0.2,
//       staggerChildren: 0.15,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { y: 20, opacity: 0 },
//   visible: {
//     y: 0,
//     opacity: 1,
//     transition: {
//       duration: 0.6,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// export default function Hero() {
//   return (
//     <section className="relative pt-26 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex flex-col justify-center bg-white text-slate-900">
//       {/* Main Content Container */}
//       <motion.div
//         className="max-w-7xl mx-auto space-y-6 sm:space-y-18 lg:space-y-28 relative z-10 w-full"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible">
//         {/* Content Block */}
//         <div className="space-y-6 max-w-7xl mx-auto">
//           {/* Section 1: Version Badge */}
//           <motion.div variants={itemVariants} className="text-left">
//             <span className="font-mono text-xs text-slate-700 block mb-2">
//               // project_status_and_updates
//             </span>
//             <motion.a
//               initial={{ opacity: 0, x: -10 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 17,
//               }}
//               href="#components"
//               className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 hover:border-slate-300 text-xs text-slate-700 transition-all shadow-xs group w-fit">
//               <span className="w-2 h-2 rounded-full bg-slate-900 animate-ping shrink-0" />
//               <span className="font-semibold text-slate-900">SyncXel V2.0</span>
//               <span className="text-slate-700 sm:hidden md:inline">
//                 • Free UI, Paid Templates & Dev Guides
//               </span>
//               <HiOutlineArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-slate-700" />
//             </motion.a>
//           </motion.div>

//           {/* Section 2: Main Headline */}
//           <motion.div variants={itemVariants} className="space-y-2 text-left">
//             <span className="font-mono text-xs text-slate-700 block">
//               // primary_headline
//             </span>
//             <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-950 tracking-tight leading-[1.1]">
//               Build Modern Web Apps <br className="hidden sm:inline" />
//               <span className="text-slate-700 block sm:inline mt-1 sm:mt-0">
//                 10x Faster
//               </span>
//             </h1>
//           </motion.div>

//           {/* Section 3: Description */}
//           <motion.div
//             initial={{ opacity: 0, x: -10 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{
//               type: "spring",
//               stiffness: 400,
//               damping: 17,
//             }}
//             variants={itemVariants}
//             className="space-y-2 text-left max-w-3xl">
//             <span className="font-mono text-xs text-slate-700 block">
//               // project_description
//             </span>
//             <motion.p
//               initial={{ opacity: 0, x: -10 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{
//                 type: "spring",
//                 stiffness: 400,
//                 damping: 17,
//               }}
//               className="text-slate-700 text-sm sm:text-base md:text-lg leading-tight font-baloo">
//               Hand-crafted React & Tailwind components, ready-to-use templates,
//               step-by-step deployment guides, and custom web development
//               services—all in one place.
//             </motion.p>
//           </motion.div>

//           {/* Section 4: Call To Actions */}
//           <motion.div
//             variants={itemVariants}
//             className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3 text-left pt-2">
//             {/* Button 1: Explore Components */}
//             <motion.a
//               initial={{ opacity: 0, y: -10 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               href="#components-prev"
//               whileHover={{ scale: 1.02, y: -2 }}
//               whileTap={{ scale: 0.98 }}
//               transition={{ type: "spring", stiffness: 400, damping: 15 }}
//               className="w-full sm:w-auto h-12 px-6 rounded-xl bg-slate-900 text-white font-medium text-xs sm:text-sm hover:bg-slate-800 transition-all flex items-center justify-between sm:justify-center sm:space-x-4 shadow-xs group cursor-pointer font-baloo">
//               <div className="flex items-center space-x-3">
//                 <HiOutlineSparkles className="w-4 h-4 text-slate-300 group-hover:-rotate-180 group-hover:scale-125 transition-transform shrink-0 duration-300" />
//                 <span className="hidden lg:inline text-slate-200 tracking-tight">
//                   return explore_components();
//                 </span>
//                 <span className="lg:hidden">Explore Components</span>
//               </div>
//               <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-700 shrink-0 sm:ml-2" />
//             </motion.a>

//             {/* Button 2: Hire Us */}
//             <motion.a
//               href="#services"
//               initial={{ opacity: 0, y: -10 }}
//               whileInView={{ opacity: 1, y: 0, delay: 0.4 }}
//               whileHover={{ scale: 1.02, y: -2 }}
//               whileTap={{ scale: 0.98 }}
//               transition={{ type: "spring", stiffness: 400, damping: 15 }}
//               className="w-full sm:w-auto h-12 px-6 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-900 font-medium text-xs sm:text-sm hover:bg-slate-50 transition-all flex items-center justify-between sm:justify-center sm:space-x-3 cursor-pointer group font-baloo shadow-xs">
//               <div className="flex items-center space-x-3">
//                 <HiOutlineCodeBracket className="w-4 h-4 text-slate-700 group-hover:scale-125 group-hover:-rotate-45 transition-transform shrink-0 duration-300" />
//                 <span className="hidden lg:inline tracking-tight">
//                   const services = () =&gt; custom_services();
//                 </span>
//                 <span className="lg:hidden">Hire Us for Custom Project</span>
//               </div>
//               <HiOutlineArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-700 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity sm:ml-2" />
//             </motion.a>
//           </motion.div>
//         </div>

//         {/* TechStack Component Integration */}
//         <TechStack />
//       </motion.div>
//     </section>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiOutlineSparkles,
//   HiOutlineCodeBracket,
//   HiOutlineArrowRight,
// } from "react-icons/hi2";
// import TechStack from "./TechStack";

// export default function HeroSection() {
//   const shouldReduceMotion = useReducedMotion();

//   const containerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: shouldReduceMotion ? 0 : 0.12,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: {
//       opacity: 0,
//       y: shouldReduceMotion ? 0 : 22,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: shouldReduceMotion ? 0 : 0.65,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       id="home"
//       className="relative isolate overflow-hidden bg-gradient-to-br from-white via-slate-50 to-slate-100 text-slate-900 transition-colors duration-500 dark:from-[#080808] dark:via-[#101010] dark:to-[#171717] dark:text-white">
//       {/* Background Decorations */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-slate-300/30 blur-[120px] dark:bg-white/[0.07]" />

//         <div className="absolute right-[-100px] top-40 h-[300px] w-[300px] rounded-full bg-blue-200/20 blur-[110px] dark:bg-slate-500/[0.08]" />

//         <div className="absolute bottom-0 left-[-100px] h-[300px] w-[300px] rounded-full bg-slate-300/20 blur-[110px] dark:bg-white/[0.04]" />
//       </div>

//       <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col justify-center px-5 pb-16 pt-32 sm:px-8 lg:px-10 lg:pt-36">
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
//           {/* Version Badge */}
//           <motion.div variants={itemVariants}>
//             <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
//               <HiOutlineSparkles className="h-4 w-4 text-slate-700 dark:text-slate-300" />
//               <span>SyncXel V2.0</span>
//               <span className="h-1 w-1 rounded-full bg-slate-400" />
//               <span>Free UI, Premium Templates & Dev Guides</span>
//             </div>
//           </motion.div>

//           {/* Main Heading */}
//           <motion.h1
//             variants={itemVariants}
//             className="mt-8 text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
//             Build Modern
//             <span className="block bg-gradient-to-r from-slate-500 via-slate-800 to-slate-500 bg-clip-text text-transparent dark:from-slate-300 dark:via-white dark:to-slate-400">
//               Web Experiences
//             </span>
//             With Confidence.
//           </motion.h1>

//           {/* Description */}
//           <motion.p
//             variants={itemVariants}
//             className="mt-7 max-w-2xl text-sm leading-7 text-slate-700 sm:text-base sm:leading-8 dark:text-slate-300">
//             Explore handcrafted React and Tailwind components, premium UI packs,
//             complete website templates, and practical development guides. Need a
//             website for your business? Let's build it together.
//           </motion.p>

//           {/* CTA Buttons */}
//           <motion.div
//             variants={itemVariants}
//             className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
//             <a
//               href="#components-prev"
//               className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-700 sm:w-auto dark:bg-white dark:text-black dark:hover:bg-slate-200">
//               <HiOutlineCodeBracket className="h-5 w-5" />
//               Explore Components
//               <HiOutlineArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </a>

//             <a
//               href="#services"
//               className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/60 px-7 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-500 hover:bg-white sm:w-auto dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-white/30 dark:hover:bg-white/[0.08]">
//               Let's Work Together
//               <HiOutlineArrowRight className="h-4 w-4" />
//             </a>
//           </motion.div>

//           {/* Supporting Text */}
//           <motion.div
//             variants={itemVariants}
//             className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-700 dark:text-slate-300">
//             <span className="flex items-center gap-2">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//               Developer Resources
//             </span>

//             <span className="hidden h-1 w-1 rounded-full bg-slate-400 sm:block" />

//             <span>Custom Web Development</span>

//             <span className="hidden h-1 w-1 rounded-full bg-slate-400 sm:block" />

//             <span>Modern UI Solutions</span>
//           </motion.div>
//         </motion.div>

//         {/* Technology Stack */}
//         <motion.div
//           initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{
//             duration: shouldReduceMotion ? 0 : 0.7,
//             delay: shouldReduceMotion ? 0 : 0.5,
//           }}
//           className="mt-16">
//           <TechStack />
//         </motion.div>
//       </div>
//     </section>
//   );
// }

{
  /* Background atmosphere */
}
{
  /* <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(148,163,184,0.18),transparent_2%)] dark:bg-[radial-gradient(ellipse_at_70%_20%,rgba(148,163,184,0.09),transparent_42%)]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(148,163,184,4)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,4)_1px,transparent_1px)] [background-size:56px_56px] dark:opacity-[0.12]" />
        <div className="absolute inset-x-0 bottom-6 h-96 bg-gradient-to-t from-[#fafafa] to-transparent dark:from-[#090909]" />
      </div> */
}

{
  /* Background atmosphere */
}
{
  /* <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Soft radial glow *
        <div
          className="absolute -top-40 right-[-10%] h-[500px] w-[600px] rounded-full
    bg-blue-400/[0.5] blur-[100px]
    dark:bg-blue-400/[0.42]"
        />

        {/* Secondary glow *
        <div
          className="absolute left-[-20%] top-[60%] h-[450px] w-[450px] rounded-full
    bg-slate-700 blur-[100px]
    dark:bg-slate-300/40"
        />

        {/* Grid pattern *
        <div
          className="absolute inset-0 opacity-[0.7] dark:opacity-[0.5]"
          style={{
            backgroundImage: `
        linear-gradient(to right, rgba(148,163,184,0.15) 1px, transparent 50px),
        linear-gradient(to bottom, rgba(148,163,184,0.15) 1px, transparent 50px)
      `,
            backgroundSize: "56px 56px",
            maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 100%)",
          }}
        />

        {/* Bottom fade *
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-white to-transparent dark:from-slate-950" />
      </div> */
}

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiArrowDownRight,
//   HiArrowRight,
//   HiArrowUpRight,
//   HiCheck,
//   HiCodeBracket,
//   HiCommandLine,
//   HiCubeTransparent,
//   HiSparkles,
// } from "react-icons/hi2";
// // import TechStack from "./TechStack";
// import { FaLaptopCode } from "react-icons/fa6";
// import { LuBriefcaseBusiness } from "react-icons/lu";

// import BackgroundAtmosphere from "../../../components/common/BackgroundAtmoshere";

// const technologies = ["React", "Tailwind CSS", "TypeScript"];

// function PreviewVisual() {
//   return (
//     <div className="relative mx-auto w-full max-w-180">
//       {/* Ambient glow */}
//       <div className="absolute inset-8 rounded-full bg-slate-950/90 blur-[90px] dark:bg-slate-950/90" />

//       {/* Floating top label */}
//       <motion.div
//         initial={{ opacity: 0, y: 12 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.15, duration: 0.6 }}
//         className="absolute right-2 top-2 z-20 hidden items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-3 py-3 text-[11px] font-medium text-slate-700 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:flex dark:border-white/10 dark:bg-[#171717]/90 dark:text-slate-300">
//         <span className="h-2 w-2 rounded-full bg-emerald-500" />
//         Crafted for the modern web
//       </motion.div>

//       {/* Main browser frame */}
//       <motion.div
//         initial={{ opacity: 0, y: 28, rotate: 1.5 }}
//         animate={{ opacity: 1, y: 0, rotate: 0 }}
//         transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
//         className="relative z-10 overflow-hidden rounded-[22px] border border-slate-200/90 bg-white shadow-[0_30px_100px_-35px_rgba(15,23,42,0.25)] dark:border-white/10 dark:bg-slate-950/90 dark:shadow-[0_30px_100px_-35px_rgba(0,0,0,0.8)]">
//         {/* Browser top bar */}
//         <div className="flex items-center justify-start border-b border-slate-200/80 px-4 py-3.5 dark:border-white/10">
//           <div className="flex items-center gap-0.5">
//             <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B63]" />
//             <span className="h-2.5 w-2.5 rounded-full bg-[#F5BD4F]" />
//             <span className="h-2.5 w-2.5 rounded-full bg-[#54C96B]" />
//           </div>

//           <div className="flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 ml-1.5 text-[10px] text-slate-700 dark:bg-white/5 dark:text-slate-300">
//             <HiCubeTransparent className="h-3.5 w-3.5" />
//             syncxel.dev / preview
//           </div>

//           <HiArrowUpRight className="h-4 w-4 text-slate-700 ml-2" />
//         </div>

//         {/* Preview content */}
//         <div className="grid gap-0 sm:grid-cols-[0.92fr_1.2fr]">
//           {/* Code panel */}
//           <div className="border-b border-slate-200/80 p-5 sm:border-b-0 sm:border-r dark:border-white/10">
//             <div className="mb-5 flex items-center justify-between">
//               <span className="text-[10px] uppercase tracking-[0.18em] text-slate-400">
//                 // component.tsx
//               </span>
//               <HiCodeBracket className="h-4 w-4 text-slate-400" />
//             </div>

//             <div className="space-y-0.5 font-mono text-[11px] leading-relaxed sm:text-xs">
//               <p className="text-violet-500 dark:text-violet-400">
//                 import{" "}
//                 <span className="text-slate-400">
//                   {"{"} motion {"}"}
//                 </span>
//               </p>
//               <p className="pl-3 text-slate-400">
//                 from{" "}
//                 <span className="text-emerald-600 dark:text-emerald-400">
//                   "framer-motion"
//                 </span>
//                 ;
//               </p>
//               <p className="pt-3 text-blue-600 dark:text-blue-400">
//                 export default function
//               </p>
//               <p className="text-slate-800 dark:text-slate-200">
//                 Button<span className="text-slate-400">()</span> {"{"}
//               </p>
//               <p className="pl-3 text-slate-700 dark:text-slate-300">
//                 return (
//               </p>
//               <p className="pl-6 text-rose-500 dark:text-rose-400">
//                 <span className="text-slate-400">{"<"}</span>motion.button
//               </p>
//               <p className="pl-9 text-slate-400">
//                 whileHover
//                 <span className="text-amber-600 dark:text-amber-300">
//                   ={"{{"} scale: 1.03 {"}}"}
//                 </span>
//               </p>
//               <p className="pl-9 text-slate-400">
//                 className=
//                 <span className="text-emerald-600 dark:text-emerald-400">
//                   "..."
//                 </span>
//               </p>
//               <p className="pl-6 text-rose-500 dark:text-rose-400">
//                 <span className="text-slate-400">{"</"}</span>motion.button
//                 <span className="text-slate-400">{">"}</span>
//               </p>
//               <p className="pl-3 text-slate-700 dark:text-slate-300">);</p>
//               <p className="text-slate-800 dark:text-slate-200">{"}"}</p>
//             </div>

//             <div className="mt-8 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-white/[0.07]">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//               <span className="font-mono text-[10px] text-slate-400">
//                 clean_code.jsx
//               </span>
//             </div>
//           </div>

//           {/* Live component preview */}
//           <div className="flex min-h-72.5 flex-col justify-between bg-gradient-to-br from-slate-50 to-white p-7 dark:from-slate-950/90 dark:to-slate-700/30">
//             <div className="flex items-center justify-between">
//               <span className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
//                 Live component
//               </span>
//               <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-[10px] font-medium text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
//                 Preview
//               </span>
//             </div>

//             <div className="my-7 rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/90">
//               <div className="mb-5 flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-semibold text-slate-900 dark:text-white">
//                     Build something great.
//                   </p>
//                   <p className="mt-1 text-[11px] text-slate-400 leading-tight">
//                     Thoughtful UI. Better experiences.
//                   </p>
//                 </div>
//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-black">
//                   <HiSparkles className="h-5 w-5" />
//                 </div>
//               </div>

//               <motion.div
//                 whileHover={{ scale: 1.03 }}
//                 className="flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-white dark:bg-white dark:text-black">
//                 <span className="text-xs font-semibold">
//                   Explore components
//                 </span>
//                 <HiArrowRight className="h-4 w-4" />
//               </motion.div>

//               <div className="mt-4 flex items-center gap-2">
//                 <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/30 dark:text-emerald-400">
//                   <HiCheck className="h-3 w-3" />
//                 </span>
//                 <span className="text-[11px] text-slate-400">
//                   Responsive interface
//                 </span>
//               </div>
//             </div>

//             <div className="flex items-center justify-between">
//               <span className="text-[10px] text-slate-400">
//                 UI / UX preview
//               </span>
//               <div className="flex gap-1">
//                 <span className="h-1.5 w-5 rounded-full bg-slate-900 dark:bg-white" />
//                 <span className="h-1.5 w-2 rounded-full bg-slate-200 dark:bg-white/20" />
//                 <span className="h-1.5 w-2 rounded-full bg-slate-200 dark:bg-white/20" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* Floating bottom card */}
//       <motion.div
//         initial={{ opacity: 0, x: 18, y: 12 }}
//         animate={{ opacity: 1, x: 0, y: 0 }}
//         transition={{ delay: 0.25, duration: 0.35 }}
//         className="absolute -bottom-7 -left-2 z-20 flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/95 py-3.5 px-5 shadow-xl shadow-slate-900/10 backdrop-blur-xl sm:-left-8 dark:border-white/10 dark:bg-slate-950/90 dark:shadow-black/30">
//         <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800 dark:bg-white/10 dark:text-white">
//           <HiCommandLine className="h-5 w-5" />
//         </div>
//         <div>
//           <p className="text-xs font-semibold text-slate-900 dark:text-white">
//             From idea to interface
//           </p>
//           <p className="mt-0.5 text-[10px] text-slate-500">
//             Design · Develop · Deliver
//           </p>
//         </div>
//       </motion.div>

//       {/* Decorative index */}
//       <div className="absolute -bottom-10 right-2 hidden font-mono text-[10px] tracking-[0.2em] text-slate-500 sm:block">
//         SX / 001
//       </div>
//     </div>
//   );
// }

// export default function HeroSection() {
//   const shouldReduceMotion = useReducedMotion();

//   const reveal = {
//     hidden: {
//       opacity: 0,
//       y: shouldReduceMotion ? 0 : 10,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: shouldReduceMotion ? 0 : 0.35,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       id="home"
//       className="relative isolate overflow-hidden bg-[#fafafa] text-slate-950 transition-colors duration-500 dark:bg-slate-950/90 dark:text-white ">
//       <BackgroundAtmosphere />

//       <div className="mx-auto max-w-full px-5 pb-16 pt-32 sm:px-8 sm:pt-36 lg:px-50 lg:pb-20 lg:pt-40">
//         <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
//           {/* Copy */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               visible: {
//                 transition: {
//                   staggerChildren: shouldReduceMotion ? 0 : 0.04,
//                 },
//               },
//             }}
//             className="relative z-10 max-w-2xl">
//             <motion.div variants={reveal}>
//               <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/75 px-3.5 py-2 shadow-sm shadow-slate-900/3 backdrop-blur-md dark:border-white/10 dark:bg-white/4">
//                 <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white dark:bg-white dark:text-black">
//                   <HiSparkles className="h-3 w-3 animate-pulse" />
//                 </span>
//                 <span className="text-[11px] font-semibold tracking-wide text-slate-700 dark:text-slate-300">
//                   SYNCXEL{" "}
//                   <span className="mx-1 text-slate-300 dark:text-slate-300">
//                     /
//                   </span>{" "}
//                   DIGITAL EXPERIENCES
//                 </span>
//                 <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//               </div>
//             </motion.div>

//             <motion.p
//               variants={reveal}
//               className="mt-9 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
//               // build beyond the ordinary
//             </motion.p>

//             <motion.h1
//               variants={reveal}
//               className="mt-4 max-w-180 text-[clamp(3.2rem,7vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.075em]">
//               Build Better
//               <span className="mt-2 block bg-gradient-to-r from-slate-500 via-slate-950 to-slate-500 bg-clip-text pb-2 text-transparent dark:from-slate-400 dark:via-white dark:to-slate-500">
//                 Digital Experiences.
//               </span>
//             </motion.h1>

//             <motion.p
//               variants={reveal}
//               className="mt-7 max-w-xl text-[15px] leading-tight text-slate-700 sm:text-base dark:text-slate-400">
//               Discover premium React UI components, UI packs and website
//               templates for developers — or partner with SyncXel to turn your
//               business ideas into powerful digital experiences.
//             </motion.p>

//             <motion.div
//               variants={reveal}
//               className="mt-9 flex flex-col gap-1.5 sm:flex-row">
//               <a
//                 href="#components-prev"
//                 className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-950/10 transition duration-300 hover:-translate-y-1 hover:bg-slate-700 dark:bg-white dark:text-black dark:hover:bg-slate-200">
//                 Explore resources
//                 <HiArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
//               </a>

//               <a
//                 href="#services"
//                 className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-slate-500 hover:bg-white dark:border-white/15 dark:bg-white/3 dark:text-slate-200 dark:hover:border-white/30 dark:hover:bg-white/[0.07]">
//                 Discuss a project
//                 <HiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//               </a>
//             </motion.div>

//             <motion.div
//               variants={reveal}
//               className="mt-10 flex items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-6 dark:border-white/10">
//               <div>
//                 <span className="flex items-center gap-2">
//                   <FaLaptopCode size={16} />
//                   <p className="text-[12px] font-semibold text-slate-800 dark:text-slate-200 pl-1">
//                     For Developers
//                   </p>
//                 </span>
//                 <p className="mt-1 text-[11px] text-slate-500">
//                   Components · UI Packs · Guides
//                 </p>
//               </div>

//               <span className="hidden h-8 w-px bg-slate-200 sm:block dark:bg-white/15" />

//               <div>
//                 <span className="flex items-center gap-2">
//                   <LuBriefcaseBusiness size={16} />
//                   <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200 pl-1">
//                     For Businesses
//                   </p>
//                 </span>
//                 <p className="mt-1 text-[11px] text-slate-500">
//                   Websites · Interfaces · Development
//                 </p>
//               </div>
//             </motion.div>
//           </motion.div>

//           {/* Visual */}
//           <div className="relative px-1 pb-8 pt-2 sm:px-5 lg:px-0">
//             <PreviewVisual />
//           </div>
//         </div>

//         {/* Technology showcase */}
//         {/* <div className="mt-24 border-t border-slate-200/80 pt-7 dark:border-white/10">
//           <TechStack />
//         </div> */}

//         {/* Scroll hint */}
//         <div className="group mt-12 hidden items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 md:flex hover:scale-105 duration-400">
//           <HiArrowDownRight className="h-3.5 w-3.5 group-hover:rotate-45 duration-400" />
//           Explore what you can build
//         </div>
//       </div>
//     </section>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiArrowRight,
//   HiArrowUpRight,
//   HiCodeBracket,
//   HiCube,
//   HiSparkles,
//   HiWindow,
//   HiCheckCircle,
// } from "react-icons/hi2";
// import { FaLaptopCode } from "react-icons/fa6";
// import { LuBriefcaseBusiness } from "react-icons/lu";
// import BackgroundAtmosphere from "../../common/BackgroundAtmoshere";

// const resources = [
//   {
//     number: "01",
//     title: "React Components",
//     description: "Ready-to-use UI elements",
//     icon: HiCodeBracket,
//     tag: "FREE RESOURCES",
//   },
//   {
//     number: "02",
//     title: "Premium UI Packs",
//     description: "Complete website sections",
//     icon: HiCube,
//     tag: "DESIGN COLLECTIONS",
//   },
//   {
//     number: "03",
//     title: "Website Templates",
//     description: "A faster way to get started",
//     icon: HiWindow,
//     tag: "COMING COLLECTIONS",
//   },
// ];

// function HeroVisual() {
//   return (
//     <div className="relative mx-auto w-full max-w-[540px]">
//       {/* <BackgroundAtmosphere /> */}
//       <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101a2c] shadow-2xl shadow-black/30">
//         {/* Preview header */}
//         <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-5">
//           <div className="flex items-center gap-2.5">
//             <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
//               <HiSparkles className="h-4 w-4" />
//             </div>

//             <div>
//               <p className="text-xs font-semibold text-white">
//                 SyncXel Resources
//               </p>
//               <p className="mt-0.5 text-[10px] text-slate-500">
//                 Your creative starting point
//               </p>
//             </div>
//           </div>

//           <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-semibold tracking-wide text-emerald-400">
//             EXPLORE
//           </span>
//         </div>

//         {/* Resource list */}
//         <div className="space-y-3 p-4 sm:p-5">
//           {resources.map((item, index) => {
//             const Icon = item.icon;

//             return (
//               <motion.div
//                 key={item.number}
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{
//                   duration: 0.4,
//                   delay: 0.15 + index * 0.1,
//                 }}
//                 className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#172338] p-3.5 transition-colors duration-300 hover:border-emerald-400/30 sm:gap-4 sm:p-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400 transition-colors group-hover:bg-emerald-400 group-hover:text-[#07111f]">
//                   <Icon className="h-5 w-5" />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p className="text-[9px] font-semibold tracking-[0.13em] text-emerald-400/80">
//                     {item.tag}
//                   </p>
//                   <h3 className="mt-1 text-sm font-semibold text-white">
//                     {item.title}
//                   </h3>
//                   <p className="mt-0 text-[11px] text-slate-400">
//                     {item.description}
//                   </p>
//                 </div>

//                 <span className="font-mono text-[10px] text-slate-600">
//                   {item.number}
//                 </span>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* Bottom information */}
//         <div className="border-t border-white/10 px-4 py-4 sm:px-5">
//           <div className="flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               <HiCheckCircle className="h-4 w-4 text-emerald-400" />
//               <span className="text-[11px] text-slate-400">
//                 Built for modern digital projects
//               </span>
//             </div>

//             <span className="font-mono text-[10px] text-slate-600">
//               SYNCXEL / 001
//             </span>
//           </div>
//         </div>
//       </div>

//       <div className="pointer-events-none absolute -bottom-5 -right-3 -z-10 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />
//     </div>
//   );
// }

// export default function HeroSection() {
//   const shouldReduceMotion = useReducedMotion();

//   const reveal = {
//     hidden: {
//       opacity: 0,
//       y: shouldReduceMotion ? 0 : 18,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: shouldReduceMotion ? 0 : 0.45,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       id="home"
//       className="relative isolate overflow-hidden bg-[#080f1e] text-white">
//       <BackgroundAtmosphere />

//       <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
//         {/* Hero content */}
//         <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
//           {/* Hero content */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               visible: {
//                 transition: {
//                   staggerChildren: shouldReduceMotion ? 0 : 0.09,
//                 },
//               },
//             }}
//             className="relative z-10 max-w-2xl">
//             <motion.div variants={reveal}>
//               <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3.5 py-2">
//                 <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 <span className="text-[10px] font-semibold tracking-[0.16em] text-emerald-300">
//                   DIGITAL STUDIO & UI RESOURCES
//                 </span>
//               </div>
//             </motion.div>

//             <motion.p
//               variants={reveal}
//               className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
//               Build beyond the ordinary.
//             </motion.p>

//             <motion.h1
//               variants={reveal}
//               className="mt-4 text-[clamp(2.8rem,6vw,5.3rem)] font-bold leading-[1.04] tracking-[-0.055em]">
//               Build Better
//               <span className="mt-1 block text-emerald-400">
//                 Digital Experiences.
//               </span>
//             </motion.h1>

//             <motion.p
//               variants={reveal}
//               className="mt-6 max-w-xl text-sm leading-tight text-slate-400 sm:text-base">
//               Everything you need to build better websites. Explore ready-made
//               React components, premium UI collections and practical resources —
//               or work with SyncXel to bring your business ideas to life.
//             </motion.p>

//             {/* Main actions */}
//             <motion.div
//               variants={reveal}
//               className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a
//                 href="#components-prev"
//                 className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-[#07111f] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-300">
//                 Explore Resources
//                 <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//               </a>

//               <a
//                 href="#services"
//                 className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-white/[0.08]">
//                 Discuss a Project
//                 <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </a>
//             </motion.div>

//             {/* Audience information */}
//             <motion.div
//               variants={reveal}
//               className="mt-10 grid gap-5 border-t border-white/10 pt-6 sm:grid-cols-2 sm:gap-8">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <FaLaptopCode className="h-4 w-4 text-emerald-400" />
//                   <h2 className="text-xs font-bold text-white">
//                     For Developers
//                   </h2>
//                 </div>
//                 <p className="mt-2 text-[11px] leading-tight text-slate-500">
//                   Components, UI Packs and Development Guides.
//                 </p>
//               </div>

//               <div>
//                 <div className="flex items-center gap-2">
//                   <LuBriefcaseBusiness className="h-4 w-4 text-emerald-400" />
//                   <h2 className="text-xs font-bold text-white">
//                     For Businesses
//                   </h2>
//                 </div>
//                 <p className="mt-2 text-[11px] leading-tight text-slate-500">
//                   Website Design, Interfaces and Custom Development.
//                 </p>
//               </div>
//             </motion.div>
//           </motion.div>

//           {/* Visual preview */}
//           <motion.div
//             initial={{
//               opacity: 0,
//               y: shouldReduceMotion ? 0 : 24,
//             }}
//             animate={{
//               opacity: 1,
//               y: 0,
//             }}
//             transition={{
//               duration: shouldReduceMotion ? 0 : 0.65,
//               delay: 0.2,
//             }}
//             className="relative z-10 px-1 sm:px-3 lg:px-0">
//             <HeroVisual />
//           </motion.div>
//         </div>

//         {/* Bottom scroll indicator */}
//         <div className="mt-16 hidden items-center justify-center gap-3 border-t border-white/[0.07] pt-6 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-600 md:flex">
//           <span className="h-px w-8 bg-slate-700" />
//           Explore what you can build
//           <span className="h-px w-8 bg-slate-700" />
//         </div>
//       </div>
//     </section>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiArrowRight,
//   HiArrowUpRight,
//   HiArrowDownRight,
//   HiCodeBracket,
//   HiCube,
//   HiSparkles,
//   HiWindow,
//   HiCheckCircle,
//   HiCommandLine,
// } from "react-icons/hi2";
// import { LuLayers } from "react-icons/lu";
// import BackgroundAtmosphere from "../../common/BackgroundAtmoshere";

// const bentoResources = [
//   {
//     number: "01",
//     title: "Bento UI & Components",
//     description: "Copy-paste React + Tailwind blocks",
//     icon: HiCodeBracket,
//     tag: "FREE & PRO",
//     href: "#dev-hub",
//   },
//   {
//     number: "02",
//     title: "Production Templates",
//     description: "Full SaaS & agency starter kits",
//     icon: HiWindow,
//     tag: "TEMPLATES",
//     href: "#dev-hub",
//   },
// ];

// function HeroVisual() {
//   return (
//     <div className="relative mx-auto w-full max-w-[540px]">
//       {/* Main Glassmorphic Studio Window */}
//       <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121215] shadow-2xl shadow-black/70">
//         {/* Subtle top radial highlight */}
//         <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_70%)]" />

//         {/* Window Header */}
//         <div className="relative flex items-center justify-between border-b border-white/10 px-4 py-3.5 sm:px-5">
//           <div className="flex items-center gap-2.5">
//             <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//               <HiSparkles className="h-4 w-4" />
//             </div>
//             <div>
//               <p className="text-xs font-semibold tracking-tight text-[#FAFAFA]">
//                 Syncxel Studio
//               </p>
//               <p className="text-[10px] text-[#A1A1AA]">
//                 UI Systems & Web Engineering
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2">
//             <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-emerald-400">
//               <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
//               LIVE PREVIEW
//             </span>
//           </div>
//         </div>

//         {/* Bento Grid Preview Inside Window */}
//         <div className="relative space-y-3 p-4 sm:p-5">
//           <div className="grid gap-3 sm:grid-cols-2">
//             {bentoResources.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <motion.a
//                   key={item.number}
//                   href={item.href}
//                   initial={{ opacity: 0, y: 12 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.4, delay: 0.15 + index * 0.1 }}
//                   className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#18181B]/90 p-4 transition-all duration-300 hover:border-emerald-500/40 hover:bg-[#1C1C20]">
//                   <div className="flex items-center justify-between">
//                     <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500 group-hover:text-[#09090B]">
//                       <Icon className="h-4 w-4" />
//                     </div>
//                     <span className="font-mono text-[10px] text-zinc-600">
//                       {item.number}
//                     </span>
//                   </div>

//                   <div className="mt-4">
//                     <p className="text-[9px] font-semibold tracking-[0.14em] text-emerald-400/90">
//                       {item.tag}
//                     </p>
//                     <h3 className="mt-1 text-sm font-semibold text-[#FAFAFA]">
//                       {item.title}
//                     </h3>
//                     <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
//                       {item.description}
//                     </p>
//                   </div>
//                 </motion.a>
//               );
//             })}
//           </div>

//           {/* Live Code + Agency Mockup Split Strip */}
//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.4, delay: 0.35 }}
//             className="rounded-xl border border-white/10 bg-[#0D0D10] p-3.5">
//             <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.06] pb-2">
//               <div className="flex items-center gap-1.5">
//                 <span className="h-2 w-2 rounded-full bg-zinc-700" />
//                 <span className="h-2 w-2 rounded-full bg-zinc-700" />
//                 <span className="h-2 w-2 rounded-full bg-emerald-500/60" />
//                 <span className="ml-1.5 font-mono text-[10px] text-zinc-500">
//                   StudioCard.tsx
//                 </span>
//               </div>
//               <span className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-emerald-400">
//                 Tailwind + Motion
//               </span>
//             </div>

//             <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-zinc-400">
//               <code>
//                 <span className="text-emerald-400">export const</span>{" "}
//                 <span className="text-[#FAFAFA]">SyncxelStudio</span> = () =&gt;
//                 ({"\n"}
//                 {"  "}&lt;<span className="text-emerald-300">motion.div</span>{" "}
//                 className=
//                 <span className="text-zinc-300">
//                   "bg-[#121215] border-white/10"
//                 </span>{" "}
//                 /&gt;
//                 {"\n"});
//               </code>
//             </pre>
//           </motion.div>
//         </div>

//         {/* Bottom Status Bar */}
//         <div className="border-t border-white/10 bg-[#0E0E11] px-4 py-3.5 sm:px-5">
//           <div className="flex flex-wrap items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               <HiCheckCircle className="h-4 w-4 text-emerald-400" />
//               <span className="text-[11px] text-[#A1A1AA]">
//                 Crafted in Sri Lanka for global brands & devs
//               </span>
//             </div>

//             <span className="font-mono text-[10px] text-zinc-500">
//               SYNCXELSTUDIO.COM
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Ambient Emerald Glow */}
//       <div className="pointer-events-none absolute -bottom-6 -right-4 -z-10 h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl" />
//     </div>
//   );
// }

// export default function HeroSection() {
//   const shouldReduceMotion = useReducedMotion();

//   const reveal = {
//     hidden: {
//       opacity: 0,
//       y: shouldReduceMotion ? 0 : 18,
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: shouldReduceMotion ? 0 : 0.45,
//         ease: "easeOut",
//       },
//     },
//   };

//   return (
//     <section
//       id="home"
//       className="relative isolate overflow-hidden bg-[#09090B] text-[#FAFAFA]">
//       {/* <BackgroundAtmosphere /> */}

//       {/* Subtle Top Spotlight */}
//       <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(16,185,129,0.13),transparent)]" />

//       <div className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
//         <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
//           {/* Left Column: Copy, CTAs & Dual-Path Cards */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               visible: {
//                 transition: {
//                   staggerChildren: shouldReduceMotion ? 0 : 0.09,
//                 },
//               },
//             }}
//             className="relative z-10 max-w-2xl">
//             <motion.div variants={reveal}>
//               <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3.5 py-1.5">
//                 <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                 <span className="text-[10px] font-semibold tracking-[0.16em] text-emerald-300">
//                   SYNCXEL STUDIO • UI & WEB AGENCY
//                 </span>
//               </div>
//             </motion.div>

//             <motion.h1
//               variants={reveal}
//               className="mt-6 text-[clamp(2.75rem,5.8vw,5.1rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#FAFAFA]">
//               Build Faster.
//               <span className="mt-1 block bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-300 bg-clip-text text-transparent">
//                 Launch Better.
//               </span>
//             </motion.h1>

//             <motion.p
//               variants={reveal}
//               className="mt-6 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//               Premium React UI components, production-ready templates & custom
//               web design for ambitious brands and developers.
//             </motion.p>

//             {/* Primary Actions */}
//             <motion.div
//               variants={reveal}
//               className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a
//                 href="#dev-hub"
//                 className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-[#09090B] shadow-lg shadow-emerald-500/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400">
//                 Explore Components
//                 <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//               </a>

//               <a
//                 href="#agency-hub"
//                 className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-[#121215] px-6 py-3 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#18181B]">
//                 Start a Project
//                 <HiArrowUpRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </a>
//             </motion.div>

//             {/* Dual-Path Glassmorphic Navigation Cards */}
//             <motion.div
//               variants={reveal}
//               className="mt-10 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-2">
//               {/* Left Card -> Scrolls to #dev-hub */}
//               <motion.a
//                 href="#dev-hub"
//                 whileHover={shouldReduceMotion ? {} : { y: -2 }}
//                 className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#121215]/90 p-4 transition-colors duration-300 hover:border-emerald-500/40 hover:bg-[#16161A]">
//                 <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.08),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

//                 <div className="relative flex items-start justify-between">
//                   <div className="flex items-center gap-2.5">
//                     <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//                       <HiCommandLine className="h-4 w-4" />
//                     </div>
//                     <h2 className="text-xs font-bold tracking-wide text-[#FAFAFA]">
//                       For Developers
//                     </h2>
//                   </div>

//                   <HiArrowDownRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-emerald-400" />
//                 </div>

//                 <p className="relative mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
//                   Components, UI Packs and Development Guides.
//                 </p>
//               </motion.a>

//               {/* Right Card -> Scrolls to #agency-hub */}
//               <motion.a
//                 href="#agency-hub"
//                 whileHover={shouldReduceMotion ? {} : { y: -2 }}
//                 className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#121215]/90 p-4 transition-colors duration-300 hover:border-emerald-500/40 hover:bg-[#16161A]">
//                 <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.08),transparent_65%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

//                 <div className="relative flex items-start justify-between">
//                   <div className="flex items-center gap-2.5">
//                     <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//                       <LuLayers className="h-4 w-4" />
//                     </div>
//                     <h2 className="text-xs font-bold tracking-wide text-[#FAFAFA]">
//                       For Businesses
//                     </h2>
//                   </div>

//                   <HiArrowDownRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-emerald-400" />
//                 </div>

//                 <p className="relative mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
//                   Website Design, Interfaces and Custom Development.
//                 </p>
//               </motion.a>
//             </motion.div>
//           </motion.div>

//           {/* Right Column: Studio Visual Preview */}
//           <motion.div
//             initial={{
//               opacity: 0,
//               y: shouldReduceMotion ? 0 : 24,
//             }}
//             animate={{
//               opacity: 1,
//               y: 0,
//             }}
//             transition={{
//               duration: shouldReduceMotion ? 0 : 0.65,
//               delay: 0.2,
//             }}
//             className="relative z-10 px-1 sm:px-3 lg:px-0">
//             <HeroVisual />
//           </motion.div>
//         </div>

//         {/* Bottom Scroll Indicator */}
//         <div className="mt-16 hidden items-center justify-center gap-3 border-t border-white/[0.08] pt-6 text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-500 md:flex">
//           <span className="h-px w-8 bg-zinc-800" />
//           Choose your path below
//           <span className="h-px w-8 bg-zinc-800" />
//         </div>
//       </div>
//     </section>
//   );
// }

// import React, { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import {
//   HiArrowRight,
//   HiArrowUpRight,
//   HiArrowDownRight,
//   HiSparkles,
//   HiCommandLine,
//   HiCheck,
//   HiClipboardDocument,
//   HiCodeBracket,
//   HiBolt,
//   HiComputerDesktop,
//   HiCubeTransparent,
// } from "react-icons/hi2";
// import { LuLayers } from "react-icons/lu";

// import Hero_Animation from "/src/components/common/Hero-Animation";

// const codeSnippet = `import { motion } from "framer-motion";

// export function SpotlightCard({ title, metric }) {
//   return (
//     <motion.div
//       whileHover={{ y: -4 }}
//       className="relative rounded-2xl border border-white/10 bg-[#0B0B0E] p-6"
//     >
//       <span className="text-xs font-mono text-emerald-400">SYNCXEL // UI</span>
//       <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
//       <p className="mt-1 text-3xl font-bold tracking-tight">{metric}</p>
//     </motion.div>
//   );
// }`;

// function InteractiveStudioStage() {
//   const [activeTab, setActiveTab] = useState("ui");
//   const [glowEnabled, setGlowEnabled] = useState(true);
//   const [pulseCount, setPulseCount] = useState(128);
//   const [copied, setCopied] = useState(false);
//   const [mousePos, setMousePos] = useState({ x: 500, y: 120 });

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     setMousePos({
//       x: e.clientX - rect.left,
//       y: e.clientY - rect.top,
//     });
//   };

//   const handleCopy = () => {
//     navigator.clipboard?.writeText(codeSnippet);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1800);
//   };

//   const tabs = [
//     { id: "ui", label: "Interactive UI", icon: HiCubeTransparent },
//     { id: "agency", label: "Studio Work", icon: HiComputerDesktop },
//     { id: "code", label: "Clean Code", icon: HiCodeBracket },
//   ];

//   return (
//     <div
//       onMouseMove={handleMouseMove}
//       className="group relative mx-auto mt-14 w-full max-w-5xl rounded-[26px] border border-white/[0.09] bg-[#0B0B0E]/90 p-2 shadow-[0_30px_120px_-20px_rgba(0,0,0,0.95)] backdrop-blur-2xl sm:mt-16 sm:p-2.5">
//       {/* Top 1px Specular Highlight */}
//       <div className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

//       {/* Dynamic Cursor Spotlight */}
//       <div
//         className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
//         style={{
//           background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.11), transparent 60%)`,
//         }}
//       />

//       {/* Inner Workspace Frame */}
//       <div className="relative overflow-hidden rounded-[20px] border border-white/[0.06] bg-[#070709]">
//         {/* Top Bar (macOS / Linear inspired) */}
//         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0B0B0E]/95 px-4 py-3 sm:px-5">
//           {/* Window Dots + Domain */}
//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-1.5">
//               <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/80" />
//               <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/80" />
//               <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
//             </div>
//             <div className="hidden items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-zinc-400 sm:flex">
//               <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//               syncxelstudio.com/playground
//             </div>
//           </div>

//           {/* Interactive Mode Switcher */}
//           <div className="flex items-center gap-1 rounded-xl border border-white/[0.07] bg-[#050507] p-1">
//             {tabs.map((tab) => {
//               const Icon = tab.icon;
//               const isActive = activeTab === tab.id;
//               return (
//                 <button
//                   key={tab.id}
//                   type="button"
//                   onClick={() => setActiveTab(tab.id)}
//                   className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-medium transition-colors ${
//                     isActive
//                       ? "text-[#050507]"
//                       : "text-zinc-400 hover:text-white"
//                   }`}>
//                   {isActive && (
//                     <motion.span
//                       layoutId="activeStudioTab"
//                       transition={{
//                         type: "spring",
//                         stiffness: 420,
//                         damping: 32,
//                       }}
//                       className="absolute inset-0 rounded-lg bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)]"
//                     />
//                   )}
//                   <Icon className="relative z-10 h-3.5 w-3.5" />
//                   <span className="relative z-10">{tab.label}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* Dynamic Canvas Content */}
//         <div className="relative min-h-[340px] p-5 sm:min-h-[370px] sm:p-7">
//           {/* Subtle inner engineering grid */}
//           <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]" />

//           <AnimatePresence mode="wait">
//             {/* TAB 1: LIVE INTERACTIVE UI COMPONENTS */}
//             {activeTab === "ui" && (
//               <motion.div
//                 key="ui"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10 }}
//                 transition={{ duration: 0.25 }}
//                 className="relative z-10 grid gap-4 md:grid-cols-12">
//                 {/* Left Big Interactive Card */}
//                 <div
//                   className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-all duration-500 md:col-span-7 ${
//                     glowEnabled
//                       ? "border-emerald-500/30 bg-gradient-to-br from-[#101815] via-[#0B0C0E] to-[#0B0B0E] shadow-[0_0_40px_-15px_rgba(16,185,129,0.35)]"
//                       : "border-white/[0.08] bg-[#0D0D11]"
//                   }`}>
//                   <div className="flex items-start justify-between gap-4">
//                     <div>
//                       <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
//                         <HiBolt className="h-3 w-3" />
//                         LIVE COMPONENT
//                       </span>
//                       <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
//                         Adaptive Surface System
//                       </h3>
//                       <p className="mt-1 text-xs leading-relaxed text-zinc-400">
//                         Try toggling the ambient engine or triggering
//                         micro-interactions below.
//                       </p>
//                     </div>

//                     {/* Real Working Toggle */}
//                     <button
//                       type="button"
//                       onClick={() => setGlowEnabled(!glowEnabled)}
//                       aria-label="Toggle ambient glow"
//                       className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-300 ${
//                         glowEnabled
//                           ? "border-emerald-400/50 bg-emerald-500/20"
//                           : "border-white/10 bg-zinc-900"
//                       }`}>
//                       <motion.span
//                         animate={{ x: glowEnabled ? 22 : 3 }}
//                         transition={{
//                           type: "spring",
//                           stiffness: 500,
//                           damping: 30,
//                         }}
//                         className={`block h-5 w-5 rounded-full ${
//                           glowEnabled
//                             ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
//                             : "bg-zinc-500"
//                         }`}
//                       />
//                     </button>
//                   </div>

//                   {/* Interactive Metric Bar + Action */}
//                   <div className="mt-7 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.07] pt-5">
//                     <div>
//                       <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
//                         Interaction Events
//                       </p>
//                       <motion.p
//                         key={pulseCount}
//                         initial={{ scale: 0.92, opacity: 0.6 }}
//                         animate={{ scale: 1, opacity: 1 }}
//                         className="mt-1 text-3xl font-bold tracking-tight text-white">
//                         {pulseCount}
//                         <span className="ml-1.5 text-xs font-medium text-emerald-400">
//                           +60fps
//                         </span>
//                       </motion.p>
//                     </div>

//                     <motion.button
//                       type="button"
//                       whileTap={{ scale: 0.95 }}
//                       onClick={() => setPulseCount((c) => c + 1)}
//                       className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-[#050507]">
//                       <HiSparkles className="h-3.5 w-3.5" />
//                       Test Motion
//                     </motion.button>
//                   </div>
//                 </div>

//                 {/* Right Stacked Micro Cards */}
//                 <div className="flex flex-col gap-4 md:col-span-5">
//                   {/* Performance Card */}
//                   <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D11] p-5">
//                     <div className="flex items-center justify-between">
//                       <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
//                         Production Ready
//                       </span>
//                       <span className="font-mono text-xs font-bold text-emerald-400">
//                         99.8%
//                       </span>
//                     </div>
//                     <div className="mt-3 flex items-end gap-1.5">
//                       {[42, 68, 55, 84, 72, 95, 88, 100].map((height, i) => (
//                         <motion.div
//                           key={i}
//                           initial={{ height: 0 }}
//                           animate={{ height: `${height * 0.56}px` }}
//                           transition={{ delay: i * 0.05, duration: 0.45 }}
//                           className={`flex-1 rounded-t-sm ${
//                             i >= 6
//                               ? "bg-gradient-to-t from-emerald-500/40 to-emerald-400"
//                               : "bg-white/[0.08]"
//                           }`}
//                         />
//                       ))}
//                     </div>
//                     <p className="mt-3 text-[11px] text-zinc-400">
//                       Zero bloat. Accessible React + Tailwind v4 primitives.
//                     </p>
//                   </div>

//                   {/* Stack Pills Card */}
//                   <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0D11] p-5">
//                     <p className="text-xs font-semibold text-white">
//                       Drop-in Architecture
//                     </p>
//                     <div className="mt-3 flex flex-wrap gap-2">
//                       {[
//                         "React 19",
//                         "Tailwind CSS",
//                         "Framer Motion",
//                         "TypeScript",
//                       ].map((tech) => (
//                         <span
//                           key={tech}
//                           className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-300">
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             )}

//             {/* TAB 2: AGENCY WORK (DESKTOP + FLOATING MOBILE MOCKUP) */}
//             {activeTab === "agency" && (
//               <motion.div
//                 key="agency"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10 }}
//                 transition={{ duration: 0.25 }}
//                 className="relative z-10 grid items-center gap-6 md:grid-cols-12">
//                 {/* Desktop Client Preview */}
//                 <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#131518] to-[#090A0C] p-5 md:col-span-8">
//                   <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
//                     <div className="flex items-center gap-2">
//                       <span className="h-2 w-2 rounded-full bg-emerald-400" />
//                       <span className="text-xs font-semibold text-white">
//                         Custom Brand Storefront & Web App
//                       </span>
//                     </div>
//                     <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
//                       DESKTOP VIEW
//                     </span>
//                   </div>

//                   <div className="mt-5 grid gap-3 sm:grid-cols-3">
//                     <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 sm:col-span-2">
//                       <p className="font-mono text-[9px] uppercase tracking-widest text-emerald-300">
//                         CONVERSION-FIRST UX
//                       </p>
//                       <h4 className="mt-1.5 text-base font-bold text-white">
//                         High-Ticket Digital Flagships
//                       </h4>
//                       <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
//                         Bespoke landing pages, SaaS dashboards & luxury
//                         e-commerce engineered for speed.
//                       </p>
//                     </div>
//                     <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-4">
//                       <span className="font-mono text-[10px] text-zinc-500">
//                         DELIVERY
//                       </span>
//                       <div>
//                         <p className="text-2xl font-bold text-white">2x</p>
//                         <p className="text-[10px] text-emerald-400">
//                           Faster launch
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mt-3 grid grid-cols-3 gap-3">
//                     {["Custom UI/UX", "Full-Stack React", "SEO & Motion"].map(
//                       (item) => (
//                         <div
//                           key={item}
//                           className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-center text-[11px] font-medium text-zinc-300">
//                           {item}
//                         </div>
//                       ),
//                     )}
//                   </div>
//                 </div>

//                 {/* Floating Mobile Mockup Frame */}
//                 <div className="mx-auto w-full max-w-[230px] rounded-[28px] border-[3px] border-zinc-800 bg-[#0B0B0E] p-3 shadow-2xl md:col-span-4">
//                   <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-zinc-800" />
//                   <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/15 to-transparent p-3.5">
//                     <span className="font-mono text-[9px] text-emerald-300">
//                       MOBILE FIRST
//                     </span>
//                     <p className="mt-1 text-xs font-bold text-white">
//                       Pixel-Perfect Responsive
//                     </p>
//                     <div className="mt-3 grid grid-cols-2 gap-2">
//                       <div className="h-12 rounded-lg border border-white/10 bg-[#121216]" />
//                       <div className="h-12 rounded-lg border border-emerald-400/30 bg-emerald-500/10" />
//                     </div>
//                     <div className="mt-2 h-8 rounded-lg bg-emerald-400/90 text-center text-[10px] font-bold leading-8 text-[#050507]">
//                       Book Discovery Call
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>
//             )}

//             {/* TAB 3: CLEAN CODE PREVIEW WITH WORKING COPY */}
//             {activeTab === "code" && (
//               <motion.div
//                 key="code"
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10 }}
//                 transition={{ duration: 0.25 }}
//                 className="relative z-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]">
//                 <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
//                   <span className="font-mono text-[11px] text-zinc-400">
//                     SpotlightCard.jsx
//                   </span>
//                   <button
//                     type="button"
//                     onClick={handleCopy}
//                     className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300">
//                     {copied ? (
//                       <>
//                         <HiCheck className="h-3.5 w-3.5 text-emerald-400" />
//                         Copied
//                       </>
//                     ) : (
//                       <>
//                         <HiClipboardDocument className="h-3.5 w-3.5" />
//                         Copy Snippet
//                       </>
//                     )}
//                   </button>
//                 </div>
//                 <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-300">
//                   <code>{codeSnippet}</code>
//                 </pre>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function HeroSection() {
//   const shouldReduceMotion = useReducedMotion();

//   const fadeUp = {
//     hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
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
//     <section
//       id="home"
//       className="relative isolate overflow-hidden bg-[#050507] text-[#FAFAFA]">
//       <Hero_Animation />

//       {/* Architectural Hairline Grid */}
//       <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_55%,transparent_100%)]" />

//       {/* Top Emerald Studio Aurora Beam */}
//       <div className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-500/[0.14] blur-[130px]" />
//       <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-px w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

//       <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-10">
//         {/* Centered Commanding Header */}
//         <motion.div
//           initial="hidden"
//           animate="visible"
//           variants={{
//             visible: {
//               transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
//             },
//           }}
//           className="mx-auto flex max-w-4xl flex-col items-center text-center">
//           {/* Announcement Pill */}
//           <motion.a
//             variants={fadeUp}
//             href="#dev-hub"
//             className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2 pr-3.5 text-xs text-zinc-300 backdrop-blur-md transition-all hover:border-emerald-500/40 hover:bg-white/[0.06]">
//             <span className="rounded-full bg-emerald-400 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#050507]">
//               New
//             </span>
//             <span className="font-medium">
//               Syncxel Studio 2.0 — UI Systems & Custom Web Engineering
//             </span>
//             <HiArrowRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-400" />
//           </motion.a>

//           {/* Giant Architectural Headline */}
//           <motion.h1
//             variants={fadeUp}
//             className="mt-8 text-[clamp(3rem,7.2vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.055em]">
//             <span className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-transparent">
//               Build Faster.
//             </span>
//             <span className="mt-1.5 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//               Launch Better.
//             </span>
//           </motion.h1>

//           {/* Subheadline */}
//           <motion.p
//             variants={fadeUp}
//             className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
//             Production-grade React UI components, templates, and bespoke web
//             engineering for ambitious founders and developers worldwide.
//           </motion.p>

//           {/* Primary CTAs */}
//           <motion.div
//             variants={fadeUp}
//             className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
//             <a
//               href="#dev-hub"
//               className="group relative inline-flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-emerald-400 px-7 text-sm font-bold text-[#050507] shadow-[0_0_35px_-5px_rgba(52,211,153,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 sm:w-auto">
//               Explore Components
//               <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </a>

//             <a
//               href="#agency-hub"
//               className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.03] px-7 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-white/[0.07] sm:w-auto">
//               Start a Project
//               <HiArrowUpRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </a>
//           </motion.div>

//           {/* Dual-Path Sleek Command Cards */}
//           <motion.div
//             variants={fadeUp}
//             className="mt-10 grid w-full max-w-2xl gap-3.5 text-left sm:grid-cols-2">
//             {/* Path 1: Developers */}
//             <a
//               href="#dev-hub"
//               className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]/85 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#101015]">
//               <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2.5">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//                     <HiCommandLine className="h-4 w-4" />
//                   </div>
//                   <span className="text-xs font-bold tracking-wide text-white">
//                     For Developers
//                   </span>
//                 </div>
//                 <HiArrowDownRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-emerald-400" />
//               </div>
//               <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
//                 Components, Pro UI Packs, Templates & Docs.
//               </p>
//             </a>

//             {/* Path 2: Businesses */}
//             <a
//               href="#agency-hub"
//               className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E]/85 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-[#101015]">
//               <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2.5">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//                     <LuLayers className="h-4 w-4" />
//                   </div>
//                   <span className="text-xs font-bold tracking-wide text-white">
//                     For Businesses
//                   </span>
//                 </div>
//                 <HiArrowDownRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-emerald-400" />
//               </div>
//               <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
//                 Custom Websites, Design Systems & Full Builds.
//               </p>
//             </a>
//           </motion.div>
//         </motion.div>

//         {/* Museum-Grade Interactive Studio Stage */}
//         <motion.div
//           initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 32 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
//           <InteractiveStudioStage />
//         </motion.div>

//         {/* Minimal Trust Strip */}
//         <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/[0.06] pt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
//           <span>React & Tailwind Specialists</span>
//           <span className="hidden h-1 w-1 rounded-full bg-emerald-500/60 sm:inline-block" />
//           <span>Based in Sri Lanka • Shipping Worldwide</span>
//           <span className="hidden h-1 w-1 rounded-full bg-emerald-500/60 sm:inline-block" />
//           <span>Fast Delivery</span>
//         </div>
//       </div>
//     </section>
//   );
// }




import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuChevronsRight, LuMouse } from "react-icons/lu";
import hero3dImg from "../../../../public/hero-3d.png";
import { getWhatsAppLink } from "../../../data/siteData";
import GitHubStarButton from "../../common/GitHubStarButton";

const Hero = () => {
  const quoteWhatsAppUrl = getWhatsAppLink(
    "Hi Syncxel Studio! I visited your website and would like to discuss a project / get a free quote."
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#E4E2DF] text-[#1A1A1A] flex flex-col justify-between pt-24 pb-20 md:pt-28 md:pb-16 px-5 sm:px-10 lg:px-14 select-none"
    >
      {/* Subtle Architectural Corner Pixel Blocks (Background Texture) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
        <div className="absolute top-16 left-8 grid grid-cols-3 gap-1">
          <span className="w-6 h-6 bg-[#D6D3CD]" />
          <span className="w-6 h-6 bg-transparent" />
          <span className="w-6 h-6 bg-[#DCD9D3]" />
          <span className="w-6 h-6 bg-transparent" />
          <span className="w-6 h-6 bg-[#D6D3CD]" />
        </div>
        <div className="absolute bottom-24 right-8 grid grid-cols-3 gap-1">
          <span className="w-6 h-6 bg-transparent" />
          <span className="w-6 h-6 bg-[#D6D3CD]" />
          <span className="w-6 h-6 bg-[#DCD9D3]" />
          <span className="w-6 h-6 bg-[#D6D3CD]" />
        </div>
      </div>

      {/* LAYER 1: Giant White Pixel-Block Watermark Typography ("Syncxel" & "Studio") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-between max-w-[1440px] mx-auto px-4 sm:px-10 py-28 md:py-24"
      >
        {/* Left-Center "Syncxel" */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-24 sm:mt-28 md:mt-32"
        >
          <span className="font-pixel text-[3.5rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9.5rem] leading-none tracking-tight text-white/95 block">
            Syncxel
          </span>
        </motion.div>

        {/* Bottom-Right "Studio" */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="self-end mb-8 sm:mb-6 md:mb-4"
        >
          <span className="font-pixel text-[3.2rem] sm:text-[5rem] md:text-[7rem] lg:text-[8.8rem] leading-none tracking-tight text-white/95 block">
            Studio
          </span>
        </motion.div>
      </div>

      {/* LAYER 2: Full-Center 3D Tactile Laptop & UI Components Render */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[96vw] sm:w-[82vw] md:w-[72vw] lg:w-[74vw] max-w-[1440px] flex items-center justify-start"
        >
          {/* Floating subtle idle motion */}
          {/* <motion.img
            src={hero3dImg}
            alt="Syncxel Studio 3D Web Engineering & React UI Components"
            animate={{ y: [0, -18, 0] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full h-auto object-contain mix-blend-multiply -translate-x-[20%] md:-translate-x-[10%] [mask-image:radial-gradient(ellipse_56%_60%_at_60%_50%,black_58%,transparent_98%)]"
          /> */}

          <motion.img
  src={hero3dImg}
  alt="Syncxel Studio 3D Web Engineering & React UI Components"
  animate={{ y: [0, -8, 0] }}
  transition={{
    duration: 5.5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="w-[88%] sm:w-[78%] md:w-[72%] max-w-[660px] h-auto object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_68%_68%_at_50%_50%,black_62%,transparent_98%)]"
/>
        </motion.div>
      </div>

      {/* LAYER 3: Foreground Architectural Content Grid */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto flex-1 flex flex-col justify-between">
        {/* TOP ROW: Stepped Headline (Left) + Pixel Cross Metric (Right) */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pt-2">
          {/* Top-Left Stepped Headline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-1 sm:space-y-1.5"
          >
            <div className="flex items-center gap-4 sm:gap-7">
              <span className="font-mono text-xs sm:text-sm tracking-[0.2em] text-[#1A1A1A]/75 shrink-0">
                ( 1 / 5 )
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight uppercase text-[#1A1A1A] leading-[1.08]">
                BUILD FAST
              </h1>
            </div>

            <div className="pl-4 sm:pl-10">
              <p className="text-2xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight uppercase text-[#1A1A1A] leading-[1.08]">
                SHIP SMART
              </p>
            </div>

            <div className="pl-10 sm:pl-24">
              <p className="text-2xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-tight uppercase text-[#1A1A1A] leading-[1.08]">
                STAY CONSISTENT
              </p>
            </div>
          </motion.div>

          {/* Top-Right Pixel-Cross & Key Studio Metric */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hidden sm:flex flex-col items-center md:items-end self-end md:self-start md:mr-12 lg:mr-24"
          >
            {/* Architectural 5-Block Pixel Cross */}
            <div
              aria-hidden="true"
              className="grid grid-cols-3 gap-0.5 mb-2 self-center"
            >
              <span className="w-2.5 h-2.5 bg-transparent" />
              <span className="w-2.5 h-2.5 bg-[#C5C2BC]" />
              <span className="w-2.5 h-2.5 bg-transparent" />
              <span className="w-2.5 h-2.5 bg-[#C5C2BC]" />
              <span className="w-2.5 h-2.5 bg-[#C5C2BC]" />
              <span className="w-2.5 h-2.5 bg-[#C5C2BC]" />
              <span className="w-2.5 h-2.5 bg-transparent" />
              <span className="w-2.5 h-2.5 bg-[#C5C2BC]" />
              <span className="w-2.5 h-2.5 bg-transparent" />
            </div>

            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl lg:text-5xl font-normal tracking-tight text-[#1A1A1A]">
                100+
              </span>
              <span className="font-pixel text-[10px] sm:text-xs tracking-wider uppercase text-[#1A1A1A]/80">
                UI COMPONENTS
              </span>
            </div>
          </motion.div>
        </div>

        {/* MIDDLE-RIGHT MICRO-COPY */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="hidden md:block self-end max-w-[230px] mr-4 lg:mr-10 my-auto"
        >
          <p className="text-xs lg:text-[13px] leading-relaxed text-[#1A1A1A]/80 font-medium">
            From idea to scalable product — we build with precision.
          </p>
        </motion.div>

        {/* BOTTOM ROW: Studio Summary & Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md space-y-4 pt-44 sm:pt-52 md:pt-0"
        >
          <GitHubStarButton className="h-11 shrink-0 self-start sm:self-auto" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/80 max-w-[340px]">
            We design high-converting websites for brands &amp; craft
            copy-paste React UI systems for developers.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* Primary Tangerine CTA with Inner White Arrow Square */}
            <a
              href={quoteWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3.5 bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-pixel text-[11px] sm:text-xs tracking-wider uppercase rounded-lg pl-4 pr-1.5 py-1.5 transition-all duration-200 shadow-sm cursor-pointer"
            >
              <span>GET A QUOTE</span>
              <span className="w-7 h-7 rounded-[6px] bg-white flex items-center justify-center text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5">
                <LuChevronsRight className="w-4 h-4" />
              </span>
            </a>

            {/* Secondary Stone Button */}
            <Link
              to="/components"
              className="inline-flex items-center justify-center bg-[#CBC8C2] hover:bg-[#BEB9B2] text-[#1A1A1A] font-pixel text-[11px] sm:text-xs tracking-wider uppercase rounded-lg px-5 py-3 transition-colors duration-200"
            >
              EXPLORE DEVHUB
            </Link>
          </div>
        </motion.div>
      </div>

      {/* BOTTOM-CENTER STEPPED ARCHITECTURAL SCROLL DOCK */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <div className="relative bg-[#D3D0CA] px-8 sm:px-12 pt-2.5 pb-2 rounded-t-2xl flex flex-col items-center gap-1 shadow-[0_-1px_0_rgba(255,255,255,0.4)]">
          {/* Stepped side shoulders matching Pixelcore dock */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 -left-5 w-6 h-5 bg-[#D3D0CA] rounded-tl-xl"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute bottom-0 -right-5 w-6 h-5 bg-[#D3D0CA] rounded-tr-xl"
          />

          <LuMouse className="w-3.5 h-3.5 text-[#1A1A1A]/75 animate-bounce" />
          <span className="font-pixel text-[9px] sm:text-[10px] leading-[1.25] tracking-wider text-center text-[#1A1A1A]/80">
            Scroll to
            <br />
            explore more
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;