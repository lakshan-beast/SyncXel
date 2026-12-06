import React from "react";
import { motion } from "framer-motion";
import { LuVideo, LuKeyRound, LuShieldCheck } from "react-icons/lu";

const SPRINT_STEPS = [
  {
    day: "DAY 01",
    title: "Discovery, 50% Advance & Asset Checklist",
    description:
      "We finalize your pages, features, and timeline. Once the 50% advance is confirmed, you receive a simple checklist for your logo, brand colors, WhatsApp number, and initial product photos.",
  },
  {
    day: "DAYS 02–03",
    title: "Brand Setup & Core Layout Architecture",
    description:
      "We configure your custom theme, typography, navigation, and mobile-first Home and Shop structure tailored to your brand identity.",
  },
  {
    day: "DAYS 04–06",
    title: "Product Variants, Checkout & Admin Setup",
    description:
      "We integrate color/size selectors, WhatsApp order summary formatting, delivery fee rules, and your private database/admin dashboard.",
  },
  {
    day: "DAY 07",
    title: "Live Staging Link Preview (Revision Round 1)",
    description:
      "You get a private preview URL to test the entire store on your phone—place test orders, check animations, and share your feedback.",
  },
  {
    day: "DAYS 08–09",
    title: "Client Refinements & Mobile Speed Audit",
    description:
      "We apply your requested revisions, optimize image loading for fast mobile data speeds, and verify every link and checkout flow.",
  },
  {
    day: "DAY 10",
    title: "Final Balance, Domain Launch & Video Guide",
    description:
      "Upon final approval and remaining 50% payment, we connect your custom domain (.com / .lk), transfer account credentials, and send a 3-minute tutorial video.",
  },
];

export default function SprintTimeline() {
  return (
    <section
      id="sprint-timeline"
      className="relative w-full bg-[#E4E2DF] text-[#1A1A1A] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/10">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/65">
                03 // EXECUTION WORKFLOW
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F98B1D] text-[#1A1A1A]">
                10-DAY SOLO SPRINT
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.1]">
              FROM KICKOFF TO LIVE STORE
              <span className="block pl-4 sm:pl-10 text-[#1A1A1A]/75">
                IN CLEAR MILESTONES.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            No endless agency delays. You work directly with the lead engineer
            through structured checkpoints until launch day.
          </p>
        </div>

        {/* 6-Step Sprint Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-2">
          {SPRINT_STEPS.map((item, idx) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-lg bg-[#1A1A1A] px-3.5 py-1 font-mono text-[10px] tracking-wider text-[#F98B1D]">
                    {item.day}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1A1A1A]/40">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#1A1A1A]">
                  {item.title}
                </h3>

                <p className="mt-2.5 px-2 text-xs sm:text-[13px] leading-relaxed text-[#1A1A1A]/75">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Official Handover Kit Highlight Strip */}
        <div className="mt-8 rounded-2xl border border-[#1A1A1A] bg-[#1A1A1A] p-6 sm:p-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#F98B1D]">
                INCLUDED IN EVERY HANDOVER KIT
              </span>
              <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight">
                You own your infrastructure—and know how to run it.
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:max-w-3xl">
              <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.06] p-3.5 border border-white/10">
                <LuKeyRound className="w-4 h-4 text-[#F98B1D] shrink-0 mt-0.5" />
                <span className="text-xs text-[#E4E2DF]/90">
                  Deployed on your own Vercel, Supabase &amp; Domain accounts
                </span>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.06] p-3.5 border border-white/10">
                <LuVideo className="w-4 h-4 text-[#F98B1D] shrink-0 mt-0.5" />
                <span className="text-xs text-[#E4E2DF]/90">
                  Custom 3-minute screen-record tutorial to add/edit products
                </span>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-white/[0.06] p-3.5 border border-white/10">
                <LuShieldCheck className="w-4 h-4 text-[#F98B1D] shrink-0 mt-0.5" />
                <span className="text-xs text-[#E4E2DF]/90">
                  14–30 days free post-launch technical bug-fix support
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
