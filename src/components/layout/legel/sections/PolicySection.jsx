// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";

// export default function PolicySection({
//   number,
//   title,
//   description,
//   children,
// }) {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <motion.section
//       initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.1 }}
//       transition={{ duration: 0.5 }}
//       className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10 dark:border-slate-800 dark:bg-slate-900/70"
//     >
//       <div className="mb-8 border-b border-slate-100 pb-7 dark:border-slate-800">
//         <div className="mb-4 flex items-center gap-3">
//           <span className="text-xs font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
//             {number}
//           </span>

//           <span className="h-px w-8 bg-blue-500/60" />
//         </div>

//         <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
//           {title}
//         </h2>

//         {description && (
//           <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
//             {description}
//           </p>
//         )}
//       </div>

//       <div className="space-y-8">{children}</div>
//     </motion.section>
//   );
// }

// export function PolicyItem({ title, children }) {
//   return (
//     <div>
//       <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white">
//         {title}
//       </h3>

//       <div className="text-sm leading-7 text-slate-600 dark:text-slate-400">
//         {children}
//       </div>
//     </div>
//   );
// }

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function PolicySection({
  number,
  title,
  description,
  children,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#0B0B0E] p-6 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] sm:p-8 lg:p-10">
      {/* Top 1px Specular Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />

      <div className="mb-8 border-b border-white/[0.08] pb-7">
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
            {number}
          </span>
          <span className="h-px w-8 bg-emerald-500/40" />
        </div>

        <h2 className="font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
          {title}
        </h2>

        {description && (
          <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
            {description}
          </p>
        )}
      </div>

      <div className="space-y-8">{children}</div>
    </motion.section>
  );
}

export function PolicyItem({ title, children }) {
  return (
    <div className="rounded-xl border border-white/[0.05] bg-[#070709]/60 p-5">
      <h3 className="mb-2.5 font-heading text-base font-bold text-[#FAFAFA]">
        {title}
      </h3>

      <div className="text-xs leading-7 text-[#A1A1AA] sm:text-sm [&_ul]:marker:text-emerald-400">
        {children}
      </div>
    </div>
  );
}
