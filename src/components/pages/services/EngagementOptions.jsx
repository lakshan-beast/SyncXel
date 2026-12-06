// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiOutlineCheckCircle,
//   HiOutlineDevicePhoneMobile,
//   HiOutlineAdjustmentsHorizontal,
//   HiOutlineChatBubbleLeftRight,
//   HiOutlineSparkles,
//   HiArrowUpRight,
// } from "react-icons/hi2";

// const studioPillars = [
//   { icon: HiOutlineDevicePhoneMobile, label: "Responsive by Design" },
//   { icon: HiOutlineAdjustmentsHorizontal, label: "Tailored to Your Goals" },
//   { icon: HiOutlineChatBubbleLeftRight, label: "Clear Communication" },
//   { icon: HiOutlineSparkles, label: "Obsessive UI Detail" },
// ];

// const engagementModels = [
//   {
//     title: "Design & Dev Sprints",
//     badge: "1–2 Weeks",
//     highlighted: true,
//     description:
//       "Ideal for high-converting landing pages, portfolio revamps, or rapid MVP launches.",
//     features: [
//       "Custom UI/UX design & interactive motion",
//       "Responsive React + Tailwind implementation",
//       "SEO, speed & clean deployment handover",
//     ],
//     ctaLabel: "Start a Sprint",
//     href: "/contact?scope=sprint",
//   },
//   {
//     title: "Full Product Dev",
//     badge: "Custom Scope",
//     highlighted: false,
//     description:
//       "End-to-end engineering for multi-page business sites, SaaS frontends, and web apps.",
//     features: [
//       "Full component architecture & design system",
//       "Custom dashboards, booking & e-commerce flows",
//       "Database, auth & third-party API integrations",
//     ],
//     ctaLabel: "Discuss Scope",
//     href: "/contact?scope=full-build",
//   },
//   {
//     title: "Retainer Support",
//     badge: "Monthly",
//     highlighted: false,
//     description:
//       "Ongoing design and frontend engineering partnership as your product grows.",
//     features: [
//       "Continuous UI features & section iterations",
//       "Priority maintenance & performance updates",
//       "Direct async communication with the studio",
//     ],
//     ctaLabel: "Inquire",
//     href: "/contact?scope=retainer",
//   },
// ];

// export default function EngagementModels() {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <section className="relative px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
//       <div className="mx-auto max-w-6xl">
//         {/* Compact Why Syncxel Trust Strip */}
//         <div className="mb-16 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-[#0B0B0E]/80 p-4 sm:p-5 lg:grid-cols-4">
//           {studioPillars.map((pillar) => {
//             const Icon = pillar.icon;
//             return (
//               <div
//                 key={pillar.label}
//                 className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-3">
//                 <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
//                   <Icon className="h-4 w-4" />
//                 </div>
//                 <span className="text-xs font-medium text-zinc-200">
//                   {pillar.label}
//                 </span>
//               </div>
//             );
//           })}
//         </div>

//         {/* Centered Header */}
//         <div className="mx-auto mb-12 max-w-2xl text-center">
//           <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
//             // Engagement Options
//           </span>
//           <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
//             Flexible Ways to Work
//           </h2>
//           <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
//             Every project has a different scope. Choose the engagement model
//             that fits your timeline best.
//           </p>
//         </div>

//         {/* 3-Column Engagement Cards */}
//         <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
//           {engagementModels.map((model, index) => (
//             <motion.article
//               key={model.title}
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.15 }}
//               transition={{
//                 duration: 0.45,
//                 delay: shouldReduceMotion ? 0 : index * 0.08,
//               }}
//               className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
//                 model.highlighted
//                   ? "border-emerald-500/35 bg-gradient-to-b from-emerald-500/[0.09] via-[#0B0B0E] to-[#0B0B0E] shadow-[0_0_45px_-20px_rgba(16,185,129,0.3)]"
//                   : "border-white/[0.08] bg-[#0B0B0E] hover:border-white/15"
//               }`}>
//               {model.highlighted && (
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
//                 />
//               )}

//               <div>
//                 <div className="flex items-center justify-between gap-3">
//                   <h3 className="font-heading text-lg font-bold tracking-tight text-[#FAFAFA]">
//                     {model.title}
//                   </h3>
//                   <span
//                     className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
//                       model.highlighted
//                         ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
//                         : "border-white/10 bg-white/[0.04] text-zinc-400"
//                     }`}>
//                     {model.badge}
//                   </span>
//                 </div>

//                 <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">
//                   {model.description}
//                 </p>

//                 <div className="my-5 h-px bg-white/[0.07]" />

//                 <ul className="space-y-2.5">
//                   {model.features.map((feature) => (
//                     <li
//                       key={feature}
//                       className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300">
//                       <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="mt-7 pt-2">
//                 <Link
//                   to={model.href}
//                   className={`group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-xs font-bold transition-all duration-300 ${
//                     model.highlighted
//                       ? "bg-emerald-400 text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] hover:-translate-y-0.5 hover:bg-emerald-300"
//                       : "border border-white/10 bg-white/[0.03] text-[#FAFAFA] hover:border-emerald-500/40 hover:bg-white/[0.06]"
//                   }`}>
//                   {model.ctaLabel}
//                   <HiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </Link>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuChevronsRight,
  LuArrowUpRight,
  LuCheck,
  LuClock,
} from "react-icons/lu";
import { ENGAGEMENT_OPTIONS, getWhatsAppLink } from "../../../data/siteData";

export default function EngagementOptions() {
  return (
    <section
      id="engagement-options"
      className="relative w-full bg-[#E4E2DF] text-[#1A1A1A] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/65">
                01 // HOW WE START
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F98B1D] text-[#1A1A1A]">
                FLEXIBLE WORKFLOWS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.1]">
              CHOOSE YOUR STARTING POINT.
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            Every project begins with your business goals—not rigid templates.
            Start from scratch with your own vision, or pick a live demo or
            visual concept to customize.
          </p>
        </div>

        {/* 3 Engagement Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ENGAGEMENT_OPTIONS.map((option, idx) => {
            const isPrimary = idx === 0;
            const whatsappHref = option.whatsappMsg
              ? getWhatsAppLink(option.whatsappMsg)
              : null;

            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-3xl border-2 p-8 sm:px-10 flex flex-col justify-between transition-all duration-200 ${
                  isPrimary
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-lg"
                    : "bg-[#F3F1ED] text-[#1A1A1A] border-[#1A1A1A]/12 hover:border-[#F98B1D]/30 shadow-[0_2px_10px_rgba(26,26,26,0.2)]"
                }`}>
                <div>
                  {/* Step & Delivery Timeline */}
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`font-mono text-[10px] tracking-wider uppercase ${
                        isPrimary ? "text-[#F98B1D]" : "text-[#1A1A1A]/65"
                      }`}>
                      {option.step}
                    </span>

                    <span
                      className={`inline-flex items-center gap-2.5 rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                        isPrimary
                          ? "bg-white/10 text-white"
                          : "bg-[#E4E2DF] text-[#1A1A1A]"
                      }`}>
                      <LuClock className="w-3 h-3 text-[#F98B1D]" />
                      {option.timeline}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight leading-snug">
                    {option.title}
                  </h3>

                  <p
                    className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                      isPrimary ? "text-[#E4E2DF]/80" : "text-[#1A1A1A]/75"
                    }`}>
                    {option.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <ul
                    className={`mt-6 pt-5 border-t space-y-2.5 ${
                      isPrimary ? "border-white/12" : "border-[#1A1A1A]/10"
                    }`}>
                    {option.highlights.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs font-medium">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                            isPrimary
                              ? "bg-[#F98B1D] text-[#1A1A1A]"
                              : "bg-[#1A1A1A] text-[#F98B1D]"
                          }`}>
                          <LuCheck className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span
                          className={
                            isPrimary ? "text-white/90" : "text-[#1A1A1A]/85"
                          }>
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 pt-4 space-y-2.5">
                  {whatsappHref ? (
                    <>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full inline-flex items-center justify-between rounded-4xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider pl-6 pr-1.5 py-1.5 transition-colors">
                        <span>{option.ctaText}</span>
                        <span className="w-9 h-9 rounded-4xl bg-white flex items-center justify-center text-[#1A1A1A] transition-transform group-hover:translate-x-0.5">
                          <LuChevronsRight className="w-4 h-4" />
                        </span>
                      </a>

                      <Link
                        to="/contact?option=custom-vision"
                        className="w-full inline-flex items-center justify-center gap-5 rounded-4xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] py-2.5 font-mono text-[11px] font-semibold text-white/85 transition-colors">
                        <span>Or Fill Project Brief Form</span>
                        <LuArrowUpRight className="w-3.5 h-3.5 text-[#F98B1D]" />
                      </Link>
                    </>
                  ) : (
                    <Link
                      to={option.route || "/projects"}
                      className="group w-full inline-flex items-center justify-between rounded-4xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] font-mono text-[11px] uppercase tracking-wider px-6 py-3.5 transition-colors">
                      <span>{option.ctaText}</span>
                      <LuArrowUpRight className="w-4 h-4 text-[#F98B1D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
