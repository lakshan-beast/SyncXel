import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuShoppingBag,
  LuSparkles,
  LuUserCheck,
  LuArrowUpRight,
} from "react-icons/lu";

const FOCUSED_NICHES = [
  {
    code: "NICHE // 01",
    badge: "PRIMARY SPECIALTY",
    title: "Fashion, Clothing & Lifestyle Boutiques",
    problemSolved:
      "Stop losing sales in DMs answering 'Price?' and 'Medium available?' all day. Let customers browse color variants, check size guides, and send complete orders straight to your WhatsApp.",
    features: [
      "Color swatch photo switching & live size matrices",
      "Instant product code search (e.g., #0103) for FB/IG traffic",
      "Localized COD, Online Transfer & Bank Deposit checkout",
      "Easy Admin Dashboard to update stock & seasonal banners",
    ],
    quoteParam: "fashion-store",
    icon: LuShoppingBag,
  },
  {
    code: "NICHE // 02",
    badge: "E-COMMERCE & D2C",
    title: "Specialty Retail, Fragrances & D2C Brands",
    problemSolved:
      "Elevate perfumes, cosmetics, watches, and curated retail products with a distraction-free editorial storefront that builds instant brand credibility.",
    features: [
      "Clean product storytelling & scent/spec highlight cards",
      "Cart drawer with automatic district delivery fee calculation",
      "Mobile-first speed optimized for Instagram & TikTok ads",
      "SEO metadata & Open Graph social preview cards",
    ],
    quoteParam: "d2c-brand",
    icon: LuSparkles,
  },
  {
    code: "NICHE // 03",
    badge: "PORTFOLIO & BOOKING",
    title: "Personal Brands, Educators & Service Studios",
    problemSolved:
      "Stand out beyond a social profile with a fast, authoritative portfolio for photographers, language tutors, hospitality pros, and consultants.",
    features: [
      "Curated gallery / case study showcase & client testimonials",
      "Structured service packages & direct WhatsApp/Email inquiry",
      "Custom interactive tools (quizzes, calculators, or scheduling)",
      "Fast 5–7 day turnaround with full domain setup",
    ],
    quoteParam: "portfolio-service",
    icon: LuUserCheck,
  },
];

export default function TargetNiches() {
  return (
    <section
      id="target-niches"
      className="relative w-full bg-[#DCD9D3] text-[#1A1A1A] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 border-b border-[#1A1A1A]/12">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/65">
                02 // FOCUSED EXPERTISE
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
                3 CORE VERTICALS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.1]">
              BUILT FOR HIGH-GROWTH
              <span className="block pl-4 sm:pl-10 text-[#1A1A1A]/75">
                DIGITAL BUSINESSES.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            Instead of bloated generic templates, we specialize in three focused
            categories where clean UI and fast mobile checkout directly increase
            your revenue.
          </p>
        </div>

        {/* Niche Horizontal Architectural Blocks */}
        <div className="space-y-3 max-w-6xl mx-auto">
          {FOCUSED_NICHES.map((niche, idx) => {
            const Icon = niche.icon;
            return (
              <motion.div
                key={niche.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-3xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6 sm:p-8 lg:p-9 shadow-[0_2px_10px_rgba(26,26,26,0.03)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  {/* Left Info (7 Cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A1A1A] text-[#F98B1D]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#1A1A1A]/60">
                        {niche.code}
                      </span>
                      <span className="rounded-lg bg-[#F98B1D]/20 px-3.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#1A1A1A]">
                        {niche.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A1A1A]">
                      {niche.title}
                    </h3>

                    <p className="text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
                      {niche.problemSolved}
                    </p>

                    <div className="pt-2">
                      <Link
                        to={`/contact?niche=${niche.quoteParam}`}
                        className="group inline-flex items-center gap-4 rounded-xl bg-[#1A1A1A] hover:bg-[#F98B1D] text-white hover:text-[#1A1A1A] px-6 py-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors">
                        <span>REQUEST QUOTE FOR THIS NICHE</span>
                        <LuArrowUpRight className="w-4 h-4 text-[#F98B1D] group-hover:text-[#1A1A1A]" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Key Deliverables Box (5 Cols) */}
                  <div className="lg:col-span-5 rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] p-5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/65 block mb-3.5">
                      INCLUDED ARCHITECTURE
                    </span>

                    <ul className="space-y-2.5">
                      {niche.features.map((feat, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs font-medium text-[#1A1A1A]/85">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#F98B1D]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
