// import React from "react";
// import { inquirySteps } from "../../../data/contactData";

// export default function InquirySteps() {
//   return (
//     <div className="mt-10">
//       <p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
//         What happens next
//       </p>

//       <div className="space-y-5">
//         {inquirySteps.map((step, index) => (
//           <div key={step.number} className="flex gap-4">
//             <div className="flex flex-col items-center">
//               <span className="flex w-10 h-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white font-mono text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
//                 {step.number}
//               </span>

//               {index !== inquirySteps.length - 1 && (
//                 <span className="mt-2 h-6 w-px bg-slate-200 dark:bg-white/10" />
//               )}
//             </div>

//             <div className="pb-2">
//               <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
//                 {step.title}
//               </h3>

//               <p className="mt-0 text-xs leading-6 text-slate-500 dark:text-slate-400">
//                 {step.description}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import React from "react";
// import { inquirySteps } from "../../../data/contactData";

// export default function InquirySteps() {
//   return (
//     <div className="mt-10">
//       <p className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
//         What happens next
//       </p>

//       <div className="space-y-5">
//         {inquirySteps.map((step, index) => (
//           <div key={step.number} className="flex gap-4">
//             <div className="flex shrink-0 flex-col items-center">
//               <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101a2c] font-mono text-xs font-semibold text-emerald-400">
//                 {step.number}
//               </span>

//               {index !== inquirySteps.length - 1 && (
//                 <span className="mt-2 h-7 w-px bg-white/[0.08]" />
//               )}
//             </div>

//             <div className="pb-2 pt-1">
//               <h3 className="text-sm font-semibold text-slate-200">
//                 {step.title}
//               </h3>

//               <p className="mt-1 text-xs leading-6 text-slate-500 sm:text-sm">
//                 {step.description}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import React from "react";
import { inquirySteps } from "../../../data/contactData";

export default function InquirySteps() {
  return (
    <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-5 sm:p-6">
      <p className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
        // What Happens Next
      </p>

      <div className="space-y-4">
        {inquirySteps.map((step, index) => (
          <div key={step.number} className="flex gap-3.5">
            <div className="flex shrink-0 flex-col items-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 font-mono text-[11px] font-bold text-emerald-400">
                {step.number}
              </span>

              {index !== inquirySteps.length - 1 && (
                <span className="mt-1.5 h-full min-h-[20px] w-px bg-white/[0.08]" />
              )}
            </div>

            <div className="pb-1 pt-0.5">
              <h3 className="text-xs font-bold tracking-wide text-[#FAFAFA] sm:text-sm">
                {step.title}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
