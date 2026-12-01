// import React from "react";
// import {
//   HiOutlineShieldCheck,
//   HiOutlineDocumentText,
//   HiOutlineReceiptRefund,
// } from "react-icons/hi2";

// const navigationItems = [
//   {
//     id: "privacy",
//     label: "Privacy Policy",
//     description: "Your data & privacy",
//     icon: HiOutlineShieldCheck,
//   },
//   {
//     id: "terms",
//     label: "Terms of Service",
//     description: "Product usage rules",
//     icon: HiOutlineDocumentText,
//   },
//   {
//     id: "refunds",
//     label: "Refund Policy",
//     description: "Purchases & refunds",
//     icon: HiOutlineReceiptRefund,
//   },
// ];

// export default function LegalNavigation({ activeSection, onSectionChange }) {
//   return (
//     <nav
//       aria-label="Legal policies"
//       className="flex gap-3 overflow-x-auto pb-2">
//       {navigationItems.map((item) => {
//         const Icon = item.icon;
//         const isActive = activeSection === item.id;

//         return (
//           <button
//             key={item.id}
//             type="button"
//             onClick={() => onSectionChange(item.id)}
//             aria-pressed={isActive}
//             className={`group flex min-w-55 flex-1 items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 sm:min-w-0 ${
//               isActive
//                 ? "border-blue-200 bg-blue-50 shadow-sm dark:border-blue-500/30 dark:bg-blue-500/10"
//                 : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/30 dark:hover:bg-slate-900/80"
//             }`}>
//             <span
//               className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
//                 isActive
//                   ? "bg-blue-600 text-white dark:bg-blue-500"
//                   : "bg-slate-100 text-slate-500 group-hover:text-blue-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:text-blue-400"
//               }`}>
//               <Icon className="text-xl" />
//             </span>

//             <span className="min-w-0">
//               <span
//                 className={`block text-sm font-semibold ${
//                   isActive
//                     ? "text-blue-700 dark:text-blue-400"
//                     : "text-slate-800 dark:text-slate-200"
//                 }`}>
//                 {item.label}
//               </span>

//               <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
//                 {item.description}
//               </span>
//             </span>
//           </button>
//         );
//       })}
//     </nav>
//   );
// }

import React from "react";
import {
  HiOutlineShieldCheck,
  HiOutlineDocumentText,
  HiOutlineReceiptRefund,
} from "react-icons/hi2";

const navigationItems = [
  {
    id: "privacy",
    label: "Privacy Policy",
    description: "Your data & privacy",
    icon: HiOutlineShieldCheck,
  },
  {
    id: "terms",
    label: "Terms & License",
    description: "Product usage rules",
    icon: HiOutlineDocumentText,
  },
  {
    id: "refunds",
    label: "Refund Policy",
    description: "Purchases & refunds",
    icon: HiOutlineReceiptRefund,
  },
];

export default function LegalNavigation({ activeSection, onSectionChange }) {
  return (
    <nav
      aria-label="Legal policies"
      className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSectionChange(item.id)}
            aria-pressed={isActive}
            className={`group relative flex cursor-pointer items-center gap-3.5 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
              isActive
                ? "border-emerald-500/45 bg-gradient-to-b from-emerald-500/[0.12] via-[#0B0F0D] to-[#0B0B0E] shadow-[0_0_35px_-15px_rgba(16,185,129,0.45)]"
                : "border-white/[0.08] bg-[#0B0B0E] hover:border-emerald-500/30 hover:bg-[#0F0F14]"
            }`}>
            {isActive && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
              />
            )}

            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                isActive
                  ? "border-emerald-400 bg-emerald-400 text-[#050507]"
                  : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 group-hover:border-emerald-400/40"
              }`}>
              <Icon className="h-5 w-5" />
            </span>

            <span className="min-w-0">
              <span
                className={`block font-heading text-sm font-bold ${
                  isActive ? "text-[#FAFAFA]" : "text-zinc-200"
                }`}>
                {item.label}
              </span>

              <span className="mt-0.5 block font-mono text-[11px] text-zinc-500">
                {item.description}
              </span>
            </span>
          </button>
        );
      })}
    </nav>
  );
}
