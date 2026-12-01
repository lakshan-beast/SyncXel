import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineBolt,
  HiOutlineCodeBracket,
  HiOutlineSparkles,
  HiArrowUpRight,
} from "react-icons/hi2";

const trustPillars = [
  {
    icon: HiOutlineBolt,
    title: "Fast Delivery",
    description:
      "Focused sprints from concept to production launch without bloated agency delays.",
  },
  {
    icon: HiOutlineCodeBracket,
    title: "Clean React Code",
    description:
      "Modular React, TypeScript, and Tailwind CSS architecture built for scale and maintainability.",
  },
  {
    icon: HiOutlineSparkles,
    title: "Modern Motion UI",
    description:
      "Smooth 60fps Framer Motion interactions and high-craft dark interfaces that elevate brand trust.",
  },
];

export default function WhySyncxel() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-syncxel"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#050507] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
            // The Studio Standard
          </span>

          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
            Why Syncxel Studio
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Combining sharp UI engineering with founder-led execution for
            developers and ambitious brands.
          </p>
        </motion.div>

        {/* 4-Card Bento Trust Row */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Studio & Founder Highlight */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/[0.11] via-[#0B0F0D] to-[#0B0B0E] p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
            />

            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/hero.jpg"
                  alt="Lakshan Sandeepa"
                  loading="lazy"
                  className="h-11 w-11 rounded-xl border border-emerald-400/30 object-cover"
                />
                <div>
                  <p className="font-heading text-sm font-bold text-[#FAFAFA]">
                    Lakshan Sandeepa
                  </p>
                  <p className="font-mono text-[10px] text-emerald-400">
                    Founder &amp; Lead Dev
                  </p>
                </div>
              </div>

              <h3 className="mt-5 font-heading text-lg font-bold text-[#FAFAFA]">
                Studio &amp; Founder
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                Direct collaboration from Sri Lanka with global startups,
                founders, and frontend teams.
              </p>
            </div>

            <Link
              to="/contact#team-section"
              className="group mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300">
              <span>Meet the Founder</span>
              <HiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          {/* Cards 2–4: 3 Core Trust Pillars */}
          {trustPillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: (index + 1) * 0.07 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:bg-[#0F0F14]">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-400 group-hover:text-[#050507]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-[#FAFAFA]">
                    {pillar.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>

                <span className="mt-6 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                  0{index + 1} // SYNCXEL STUDIO
                </span>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
