// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiOutlineChatAlt2,
//   HiOutlineClipboardList,
//   HiOutlineColorSwatch,
//   HiOutlineCode,
//   HiOutlineCheckCircle,
// } from "react-icons/hi";

// const steps = [
//   {
//     number: "01",
//     title: "Discover",
//     description:
//       "We discuss your idea, goals, target audience and the requirements of your project.",
//     icon: HiOutlineChatAlt2,
//   },
//   {
//     number: "02",
//     title: "Plan",
//     description:
//       "We organize the project structure, identify the required features and define the development direction.",
//     icon: HiOutlineClipboardList,
//   },
//   {
//     number: "03",
//     title: "Design",
//     description:
//       "We shape the visual direction, layouts and interface elements around your brand and user needs.",
//     icon: HiOutlineColorSwatch,
//   },
//   {
//     number: "04",
//     title: "Develop",
//     description:
//       "We build the frontend, implement interactions and make the experience responsive across devices.",
//     icon: HiOutlineCode,
//   },
//   {
//     number: "05",
//     title: "Deliver",
//     description:
//       "We review the completed work, make agreed adjustments and prepare the project for handover.",
//     icon: HiOutlineCheckCircle,
//   },
// ];

// export default function ServicesProcess() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="px-5 sm:px-8 lg:px-12 py-16 sm:py-24 bg-slate-50 dark:bg-slate-900">
//       <div className="max-w-7xl mx-auto">
//         <div className="max-w-2xl mb-12 sm:mb-16">
//           <span className="text-[11px] font-bold tracking-[0.18em] text-emerald-300 uppercase">
//             How We Work
//           </span>

//           <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-300 mt-4">
//             A clear process.
//             <span className="text-emerald-700 dark:text-emerald-800 block"> A better outcome.</span>
//           </h2>

//           <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-tight mt-4">
//             Every successful project starts with a clear understanding.
//             Our process keeps the work organized from the first
//             conversation to the final delivery.
//           </p>
//         </div>

//         <div className="relative">
//           <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-1 bg-slate-300 dark:bg-slate-700" />

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-5">
//             {steps.map((step, index) => {
//               const Icon = step.icon;

//               return (
//                 <motion.article
//                   key={step.number}
//                   initial={
//                     shouldReduceMotion ? false : { opacity: 0, y: 20 }
//                   }
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, amount: 0.2 }}
//                   transition={{
//                     duration: 0.5,
//                     delay: shouldReduceMotion ? 0 : index * 0.08,
//                   }}
//                   className="relative group bg-white dark:bg-slate-800 border-2 border-slate-300/30 dark:border-slate-700 rounded-2xl sm:rounded-tr-3xl sm:rounded-bl-3xl sm:rounded-sm p-6 sm:p-8 flex flex-col hover:border-emerald-200/30 hover:shadow-sm hover:shadow-slate-200/50 transition-all duration-300"
//                 >
//                   <div className="relative z-10 w-14 h-14 rounded-2xl  shadow-sm flex items-center justify-center bg-emerald-900 text-emerald-300 ">
//                     <Icon className="w-6 h-6" />
//                   </div>

//                   <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-600 mt-3">
//                     STEP {step.number}
//                   </span>

//                   <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-200 mt-3">
//                     {step.title}
//                   </h3>

//                   <p className="text-sm text-slate-400 leading-tight mt-3">
//                     {step.description}
//                   </p>
//                 </motion.article>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Plan",
    description:
      "We align on your goals, audience, required features, and technical architecture before writing a single line of code.",
    visual: "grid",
  },
  {
    number: "02",
    title: "Design & Motion",
    description:
      "We craft the visual direction, responsive layouts, and interactive Framer Motion prototypes tailored to your brand.",
    visual: "ui",
  },
  {
    number: "03",
    title: "Build & Launch",
    description:
      "Clean React & Tailwind engineering, cross-device QA testing, performance tuning, and seamless production handover.",
    visual: "metrics",
  },
];

function StepVisual({ type, number }) {
  return (
    <div className="relative h-32 overflow-hidden rounded-xl border border-white/[0.07] bg-[#070709] p-4">
      {/* Step Number */}
      <span className="relative z-10 font-heading text-3xl font-bold tracking-tight text-zinc-600/90">
        {number}
      </span>

      {/* Visual 1: Architectural Blueprint Grid */}
      {type === "grid" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:22px_22px]">
          <div className="absolute right-6 top-6 flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            SCOPE LOCKED
          </div>
          <div className="absolute bottom-5 right-8 h-10 w-28 rounded-lg border border-dashed border-white/15 bg-white/[0.02]" />
        </div>
      )}

      {/* Visual 2: Mini Interactive UI Wireframe */}
      {type === "ui" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 top-3 w-[62%] rounded-lg border border-white/10 bg-[#0D0D12] p-2.5 shadow-xl">
          <div className="flex items-center gap-1 border-b border-white/[0.06] pb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <div className="col-span-2 h-11 rounded border border-emerald-500/30 bg-emerald-500/15 p-1.5">
              <div className="h-1.5 w-10 rounded-full bg-emerald-300/80" />
              <div className="mt-1.5 h-1 w-14 rounded-full bg-white/20" />
            </div>
            <div className="h-11 rounded border border-white/[0.08] bg-white/[0.03]" />
          </div>
          <div className="mt-1.5 h-3.5 w-full rounded bg-white/[0.04]" />
        </div>
      )}

      {/* Visual 3: Performance Metrics Bar Chart */}
      {type === "metrics" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 top-3 flex w-[64%] flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0D0D12] p-3">
          <div className="flex items-end gap-1.5">
            {[35, 55, 45, 72, 65, 88, 96, 100].map((val, idx) => (
              <div
                key={idx}
                style={{ height: `${val * 0.42}px` }}
                className={`flex-1 rounded-t-sm ${
                  idx >= 6
                    ? "bg-gradient-to-t from-emerald-500/40 to-emerald-400"
                    : "bg-white/10"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between pt-1.5 font-mono text-[9px]">
            <span className="text-zinc-400">Production Build</span>
            <span className="text-emerald-400">99+ Score</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ServicesProcess() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
            // Studio Workflow
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
            How We Partner
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            A clear, collaborative 3-stage process from initial concept to final
            deployment.
          </p>
        </div>

        {/* Connected 3-Card Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-emerald-500/10 via-emerald-400/40 to-emerald-500/10 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.1,
                }}
                className="group relative flex flex-col rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4 transition-colors duration-300 hover:border-emerald-500/35">
                {/* Glowing Emerald Connector Node Between Cards */}
                {index < steps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[21px] top-1/2 z-20 hidden h-3 w-3 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-400/60 bg-[#050507] shadow-[0_0_14px_rgba(52,211,153,0.9)] lg:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                )}

                <StepVisual type={step.visual} number={step.number} />

                <div className="px-2 pb-2 pt-5">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-[#FAFAFA]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-[13px]">
                    {step.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
