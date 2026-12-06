// import React, { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import { HiPlus, HiMinus, HiOutlineEnvelope } from "react-icons/hi2";
// import { FaTelegramPlane } from "react-icons/fa";

// const faqItems = [
//   {
//     question: "What types of websites can you develop?",
//     answer:
//       "We build custom business websites, high-converting landing pages, personal and studio portfolios, admin dashboards, booking interfaces, and tailored React web applications.",
//   },
//   {
//     question: "Can I request a custom design for my project?",
//     answer:
//       "Yes. We align on your brand identity, preferred visual direction, required sections, and user flow before starting the design and development phase.",
//   },
//   {
//     question: "Will my website work smoothly on mobile devices?",
//     answer:
//       "Responsive engineering is built into every project from day one. Every layout and interaction is tested across mobile, tablet, and desktop screen sizes.",
//   },
//   {
//     question: "Can you build my website using React and Tailwind CSS?",
//     answer:
//       "Yes. React, TypeScript, Tailwind CSS, and Framer Motion are our core stack for building fast, maintainable components and smooth modern web experiences.",
//   },
//   {
//     question: "Can you add backend functionality?",
//     answer:
//       "Backend requirements depend on the project scope. We integrate Firebase, Supabase, APIs, and custom backend workflows wherever needed.",
//   },
//   {
//     question: "How do I get started with a project?",
//     answer:
//       "Send us a short overview of your idea, goals, and timeline via our contact page, email, or Telegram. We will review it and reply with clear next steps.",
//   },
// ];

// export default function ServicesFAQ() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
//       <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
//         {/* Left Info Column */}
//         <div>
//           <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//             // FAQ
//           </span>

//           <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-4xl">
//             Got questions?
//             <span className="mt-1 block bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
//               We&apos;ve got answers.
//             </span>
//           </h2>

//           <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
//             Common questions about our web design process, tech stack, and how
//             we collaborate with founders and teams.
//           </p>

//           {/* Direct Channels */}
//           <div className="mt-7 flex flex-wrap gap-2.5">
//             <a
//               href="mailto:syncxelofficial@gmail.com?subject=New%20Project%20Inquiry"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
//             >
//               <HiOutlineEnvelope className="h-4 w-4 text-emerald-400" />
//               Email Us
//             </a>

//             <a
//               href="https://t.me/lakshan_dev"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
//             >
//               <FaTelegramPlane className="h-3.5 w-3.5 text-emerald-400" />
//               Chat on Telegram
//             </a>
//           </div>
//         </div>

//         {/* Right Accordion Column */}
//         <div className="space-y-3">
//           {faqItems.map((item, index) => {
//             const isOpen = activeIndex === index;

//             return (
//               <div
//                 key={item.question}
//                 className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
//                   isOpen
//                     ? "border-emerald-500/35 bg-[#0D1110]"
//                     : "border-white/[0.08] bg-[#0B0B0E] hover:border-white/15"
//                 }`}
//               >
//                 <button
//                   type="button"
//                   onClick={() => setActiveIndex(isOpen ? -1 : index)}
//                   aria-expanded={isOpen}
//                   className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
//                 >
//                   <span className="text-sm font-semibold leading-snug text-[#FAFAFA] sm:text-[15px]">
//                     {item.question}
//                   </span>

//                   <span
//                     className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
//                       isOpen
//                         ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
//                         : "border-white/10 bg-white/[0.03] text-zinc-400"
//                     }`}
//                   >
//                     {isOpen ? (
//                       <HiMinus className="h-3.5 w-3.5" />
//                     ) : (
//                       <HiPlus className="h-3.5 w-3.5" />
//                     )}
//                   </span>
//                 </button>

//                 <AnimatePresence initial={false}>
//                   {isOpen && (
//                     <motion.div
//                       initial={
//                         shouldReduceMotion ? false : { height: 0, opacity: 0 }
//                       }
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.24, ease: "easeOut" }}
//                       className="overflow-hidden"
//                     >
//                       <p className="px-5 pb-6 text-xs leading-relaxed text-[#A1A1AA] sm:px-6 sm:text-sm">
//                         {item.answer}
//                       </p>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// import React, { useState } from "react";
// import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
// import { HiPlus, HiMinus, HiOutlineEnvelope } from "react-icons/hi2";
// import { FaTelegramPlane } from "react-icons/fa";

// const faqItems = [
//   {
//     question: "What types of websites can you develop?",
//     answer:
//       "We build custom business websites, high-converting landing pages, personal and studio portfolios, admin dashboards, booking interfaces, and tailored React web applications.",
//   },
//   {
//     question: "Can I request a custom design for my project?",
//     answer:
//       "Yes. We align on your brand identity, preferred visual direction, required sections, and user flow before starting the design and development phase.",
//   },
//   {
//     question: "Will my website work smoothly on mobile devices?",
//     answer:
//       "Responsive engineering is built into every project from day one. Every layout and interaction is tested across mobile, tablet, and desktop screen sizes.",
//   },
//   {
//     question: "Can you build my website using React and Tailwind CSS?",
//     answer:
//       "Yes. React, TypeScript, Tailwind CSS, and Framer Motion are our core stack for building fast, maintainable components and smooth modern web experiences.",
//   },
//   {
//     question: "Can you add backend functionality?",
//     answer:
//       "Backend requirements depend on the project scope. We integrate Firebase, Supabase, APIs, and custom backend workflows wherever needed.",
//   },
//   {
//     question: "How do I get started with a project?",
//     answer:
//       "Send us a short overview of your idea, goals, and timeline via our contact page, email, or Telegram. We will review it and reply with clear next steps.",
//   },
// ];

// export default function ServicesFAQ() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
//       <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
//         {/* Left Info Column */}
//         <div>
//           <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//             // FAQ
//           </span>

//           <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-4xl">
//             Got questions?
//             <span className="mt-1 block bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">
//               We&apos;ve got answers.
//             </span>
//           </h2>

//           <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
//             Common questions about our web design process, tech stack, and how
//             we collaborate with founders and teams.
//           </p>

//           {/* Direct Channels */}
//           <div className="mt-7 flex flex-wrap gap-2.5">
//             <a
//               href="mailto:syncxelofficial@gmail.com?subject=New%20Project%20Inquiry"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-400">
//               <HiOutlineEnvelope className="h-4 w-4 text-emerald-400" />
//               Email Us
//             </a>

//             <a
//               href="https://t.me/lakshan_dev"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-400">
//               <FaTelegramPlane className="h-3.5 w-3.5 text-emerald-400" />
//               Chat on Telegram
//             </a>
//           </div>
//         </div>

//         {/* Right Accordion Column */}
//         <div className="space-y-3">
//           {faqItems.map((item, index) => {
//             const isOpen = activeIndex === index;

//             return (
//               <div
//                 key={item.question}
//                 className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
//                   isOpen
//                     ? "border-emerald-500/35 bg-[#0D1110]"
//                     : "border-white/[0.08] bg-[#0B0B0E] hover:border-white/15"
//                 }`}>
//                 <button
//                   type="button"
//                   onClick={() => setActiveIndex(isOpen ? -1 : index)}
//                   aria-expanded={isOpen}
//                   className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6">
//                   <span className="text-sm font-semibold leading-snug text-[#FAFAFA] sm:text-[15px]">
//                     {item.question}
//                   </span>

//                   <span
//                     className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
//                       isOpen
//                         ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
//                         : "border-white/10 bg-white/[0.03] text-zinc-400"
//                     }`}>
//                     {isOpen ? (
//                       <HiMinus className="h-3.5 w-3.5" />
//                     ) : (
//                       <HiPlus className="h-3.5 w-3.5" />
//                     )}
//                   </span>
//                 </button>

//                 <AnimatePresence initial={false}>
//                   {isOpen && (
//                     <motion.div
//                       initial={
//                         shouldReduceMotion ? false : { height: 0, opacity: 0 }
//                       }
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.24, ease: "easeOut" }}
//                       className="overflow-hidden">
//                       <p className="px-5 pb-6 text-xs leading-relaxed text-[#A1A1AA] sm:px-6 sm:text-sm">
//                         {item.answer}
//                       </p>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuPlus, LuMinus } from "react-icons/lu";

const SERVICE_FAQS = [
  {
    q: "How do payments and project milestones work?",
    a: "We require a 50% advance payment to reserve your sprint slot and start development. Once your staging preview is reviewed and approved, the remaining 50% balance is due prior to connecting your custom domain and handing over final credentials.",
  },
  {
    q: "Are domain registration and hosting costs included in the quote?",
    a: "Our studio quote covers design, engineering, and setup. Domain registration (.com or .lk) and any paid third-party hosting or database upgrades are registered directly under your own name and email so you retain 100% ownership.",
  },
  {
    q: "Can I update products, prices, and stock myself after launch?",
    a: "Yes. For e-commerce stores, we set up a clean Admin Dashboard secured with role-based authentication. At handover, we also send you a short 3-minute screen-recorded video guide showing exactly how to add items and manage stock.",
  },
  {
    q: "How many revision rounds are included?",
    a: "Every project includes up to 2 structured revision rounds during the staging preview phase so we can fine-tune colors, text, spacing, and mobile responsiveness. Major new pages or features added mid-build are quoted separately.",
  },
  {
    q: "What happens if I need changes or support after the website goes live?",
    a: "Every completed website includes 14–30 days of free bug-fix support for any technical issues in our code. After that, you can request new seasonal banners, feature upgrades, or ongoing maintenance whenever needed.",
  },
];

export default function ServicesFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="services-faq"
      className="relative w-full bg-[#DCD9D3] text-[#1A1A1A] py-16 sm:py-24 px-5 sm:px-10 lg:px-14">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Title Column (4 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/65 block">
            04 // CLARITY FIRST
          </span>

          <h2 className="text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.1]">
            COMMON CLIENT QUESTIONS.
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            Transparent answers on payments, ownership, revisions, and
            post-launch support before we start.
          </p>
        </div>

        {/* Right Accordion Column (8 Cols) */}
        <div className="lg:col-span-8 space-y-3">
          {SERVICE_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] overflow-hidden transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer">
                  <span className="text-sm sm:text-base font-bold text-[#1A1A1A]">
                    {item.q}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isOpen
                        ? "bg-[#F98B1D] text-[#1A1A1A]"
                        : "bg-[#E4E2DF] text-[#1A1A1A]"
                    }`}>
                    {isOpen ? (
                      <LuMinus className="w-4 h-4" />
                    ) : (
                      <LuPlus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden px-2 text-center">
                      <div className="px-6 sm:px-6 pb-5 sm:pb-6 pt-1 border-t border-[#1A1A1A]/8 text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
