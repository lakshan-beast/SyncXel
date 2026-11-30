// import React from "react";
// import {
//   HiOutlineEnvelope,
//   HiOutlineChatBubbleLeftRight,
//   HiOutlineCodeBracket,
//   HiOutlineArrowUpRight,
// } from "react-icons/hi2";

// import { contactDetails } from "../../../data/contactData";

// const icons = {
//   email: HiOutlineEnvelope,
//   whatsapp: HiOutlineChatBubbleLeftRight,
//   github: HiOutlineCodeBracket,
// };

// export default function ContactMethods() {
//   return (
//     <div className="space-y-2">
//       {contactDetails.map((contact) => {
//         const Icon = icons[contact.id];

//         return (
//           <a
//             key={contact.id}
//             href={contact.href}
//             target={contact.id === "email" ? undefined : "_blank"}
//             rel={contact.id === "email" ? undefined : "noreferrer"}
//             className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/20 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/5">
//             <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-500/10 group-hover:text-blue-600 dark:bg-white/5 dark:text-slate-300 dark:group-hover:text-blue-400">
//               <Icon className="text-2xl" />
//             </span>

//             <span className="min-w-0 flex-1">
//               <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">
//                 {contact.label}
//               </span>

//               <span className="mt-0 block truncate text-sm font-semibold text-slate-900 dark:text-white">
//                 {contact.value}
//               </span>

//               <span className="mt-1 block text-xs text-slate-500 dark:text-slate-500">
//                 {contact.description}
//               </span>
//             </span>

//             <HiOutlineArrowUpRight className="shrink-0 text-lg text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-500" />
//           </a>
//         );
//       })}
//     </div>
//   );
// }

// import React from "react";
// import {
//   HiOutlineEnvelope,
//   HiOutlineChatBubbleLeftRight,
//   HiOutlineCodeBracket,
//   HiOutlineArrowUpRight,
// } from "react-icons/hi2";

// import { contactDetails } from "../../../data/contactData";

// const icons = {
//   email: HiOutlineEnvelope,
//   whatsapp: HiOutlineChatBubbleLeftRight,
//   github: HiOutlineCodeBracket,
// };

// export default function ContactMethods() {
//   return (
//     <div className="space-y-3">
//       {contactDetails.map((contact) => {
//         const Icon = icons[contact.id];

//         if (!Icon) return null;

//         const isEmail = contact.id === "email";

//         return (
//           <a
//             key={contact.id}
//             href={contact.href}
//             target={isEmail ? undefined : "_blank"}
//             rel={isEmail ? undefined : "noopener noreferrer"}
//             className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#101a2c] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/25 hover:bg-[#142238]">
//             <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.05] bg-white/[0.04] text-slate-300 transition-all duration-300 group-hover:border-emerald-400/10 group-hover:bg-emerald-400/10 group-hover:text-emerald-400">
//               <Icon className="text-xl" />
//             </span>

//             <span className="min-w-0 flex-1">
//               <span className="block text-xs font-medium text-slate-500">
//                 {contact.label}
//               </span>

//               <span className="mt-1 block truncate text-sm font-semibold text-slate-200">
//                 {contact.value}
//               </span>

//               <span className="mt-1 block text-xs text-slate-500">
//                 {contact.description}
//               </span>
//             </span>

//             <HiOutlineArrowUpRight className="shrink-0 text-lg text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
//           </a>
//         );
//       })}
//     </div>
//   );
// }

import React, { useState } from "react";
import {
  HiOutlineEnvelope,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCodeBracket,
  HiOutlineArrowUpRight,
  HiOutlineClipboardDocument,
  HiCheck,
  HiOutlineClock,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { contactDetails } from "../../../data/contactData";

const icons = {
  email: HiOutlineEnvelope,
  whatsapp: HiOutlineChatBubbleLeftRight,
  github: HiOutlineCodeBracket,
};

export default function ContactMethods() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e, email) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-3">
      {contactDetails.map((contact) => {
        const Icon = icons[contact.id];
        if (!Icon) return null;

        const isEmail = contact.id === "email";

        return (
          <a
            key={contact.id}
            href={contact.href}
            target={isEmail ? undefined : "_blank"}
            rel={isEmail ? undefined : "noopener noreferrer"}
            className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:bg-[#0F0F14]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-400 group-hover:text-[#050507]">
              <Icon className="h-5 w-5" />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {contact.label}
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-[#FAFAFA]">
                {contact.value}
              </span>
            </span>

            {isEmail ? (
              <button
                type="button"
                onClick={(e) => handleCopyEmail(e, contact.value)}
                aria-label="Copy email address"
                title="Copy email"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-400">
                {copied ? (
                  <HiCheck className="h-4 w-4 text-emerald-400" />
                ) : (
                  <HiOutlineClipboardDocument className="h-4 w-4" />
                )}
              </button>
            ) : (
              <HiOutlineArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
            )}
          </a>
        );
      })}

      {/* Fast Response & Global Availability Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <HiOutlineClock className="h-4 w-4" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
              Fast Response
            </span>
          </div>
          <p className="mt-2 text-xs font-medium text-zinc-300">
            Within 24 Hours
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <HiOutlineGlobeAlt className="h-4 w-4" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider">
              Global Studio
            </span>
          </div>
          <p className="mt-2 text-xs font-medium text-zinc-300">
            Sri Lanka • Worldwide
          </p>
        </div>
      </div>
    </div>
  );
}
