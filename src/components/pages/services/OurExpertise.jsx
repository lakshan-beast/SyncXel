import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  HiOutlineGlobeAlt,
  HiOutlineCodeBracket,
  HiOutlineSquares2X2,
  HiOutlineCommandLine,
  HiOutlineCalendarDays,
  HiOutlineRocketLaunch,
  HiOutlineCheckCircle,
  HiArrowUpRight,
} from "react-icons/hi2";

const expertiseItems = [
  {
    title: "Custom Brand Websites",
    icon: HiOutlineGlobeAlt,
    featured: true,
    span: "lg:col-span-2",
    features: [
      "High-performance business & company websites",
      "Custom Framer Motion animations & micro-interactions",
      "Responsive across mobile, tablet & desktop",
      "SEO structure & speed optimization",
    ],
  },
  {
    title: "SaaS & Web Apps",
    icon: HiOutlineCodeBracket,
    featured: false,
    span: "lg:col-span-1",
    features: [
      "Modern React & TypeScript architecture",
      "Custom interactive user workflows",
      "API & third-party service integrations",
      "Firebase / Supabase auth & data setup",
    ],
  },
  {
    title: "UI/UX & Design Systems",
    icon: HiOutlineSquares2X2,
    featured: false,
    span: "lg:col-span-1",
    features: [
      "Reusable Tailwind UI component libraries",
      "Typography, layout & color consistency",
      "Clear user-friendly navigation planning",
      "Scalable design tokens & patterns",
    ],
  },
  {
    title: "Admin Dashboards",
    icon: HiOutlineCommandLine,
    featured: false,
    span: "lg:col-span-1",
    features: [
      "Clean data presentation & analytics views",
      "Workflow management interfaces",
      "Role-based UI & approval panels",
      "Fast filtering, search & CRUD layouts",
    ],
  },
  {
    title: "Booking & Portfolios",
    icon: HiOutlineCalendarDays,
    featured: false,
    span: "lg:col-span-1",
    features: [
      "Booking & service scheduling interfaces",
      "Personal & creative studio portfolios",
      "Smooth gallery & case-study showcases",
      "Direct inquiry & WhatsApp/email flows",
    ],
  },
  {
    title: "Landing Page Sprints",
    icon: HiOutlineRocketLaunch,
    featured: true,
    span: "lg:col-span-2",
    features: [
      "Conversion-focused product & launch pages",
      "Sharp copy hierarchy & visual storytelling",
      "Rapid turnaround from concept to live URL",
      "Analytics, SEO metadata & deployment setup",
    ],
  },
];

export default function OurExpertise() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="core-services"
      className="relative px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Centered Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-400">
            // What We Build
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.04em] text-[#FAFAFA] sm:text-5xl">
            Our Expertise
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            From full brand websites to tailored React interfaces, every build
            is crafted for speed, clarity, and real business impact.
          </p>
        </div>

        {/* Asymmetric 6-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {expertiseItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                  item.span
                } ${
                  item.featured
                    ? "border-emerald-500/35 bg-gradient-to-br from-emerald-500/[0.14] via-[#0B0F0D] to-[#0B0B0E] shadow-[0_0_50px_-20px_rgba(16,185,129,0.35)] hover:border-emerald-400/55"
                    : "border-white/[0.08] bg-[#0B0B0E] hover:border-emerald-500/30 hover:bg-[#0E0E13]"
                }`}>
                {/* Top 1px Specular Highlight on Featured Cards */}
                {item.featured && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
                  />
                )}

                <div>
                  {/* Icon Badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300 ${
                        item.featured
                          ? "border-emerald-400/35 bg-emerald-400/15 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-[#050507]"
                          : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 group-hover:border-emerald-400/40 group-hover:bg-emerald-400 group-hover:text-[#050507]"
                      }`}>
                      <Icon className="h-5 w-5" />
                    </div>

                    <Link
                      to="/contact"
                      aria-label={`Inquire about ${item.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-zinc-500 transition-all group-hover:border-emerald-500/30 group-hover:text-emerald-400">
                      <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 font-heading text-xl font-bold tracking-tight text-[#FAFAFA]">
                    {item.title}
                  </h3>

                  {/* Checklist */}
                  <ul className="mt-4 space-y-2.5">
                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                        <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/85" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
