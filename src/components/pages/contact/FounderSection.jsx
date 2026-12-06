import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuBadgeCheck,
  LuQuote,
  LuCode,
  LuSparkles,
} from "react-icons/lu";
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import {
  STUDIO_CONFIG,
  LINKEDIN_RECOMMENDATIONS,
} from "../../../data/siteData";

/* ============================================================================
   FUTURE TEAM EXPANSION (Uncomment TEAM_MEMBERS & the UI block below when
   onboarding UI/UX designers or backend developers to Syncxel Studio)
   ============================================================================
const TEAM_MEMBERS = [
  {
    id: "member-01",
    name: "Member Name",
    role: "UI/UX & Brand Designer",
    bio: "Specializes in editorial e-commerce layouts, typography, and conversion design.",
    linkedinUrl: "https://www.linkedin.com/",
    skills: ["Figma", "Design Systems", "Branding"],
  },
  {
    id: "member-02",
    name: "Member Name",
    role: "Full-Stack & Backend Engineer",
    bio: "Handles complex database schemas, payment gateways, and API integrations.",
    linkedinUrl: "https://www.linkedin.com/",
    skills: ["Supabase", "Node.js", "PostgreSQL"],
  },
];
============================================================================ */

export default function FounderSection() {
  const [imgError, setImgError] = useState(false);

  const linkedinProfile =
    STUDIO_CONFIG.linkedinUrl || "https://www.linkedin.com/in/lakshan-sandeepa";
  const linkedinRecomendation =
    STUDIO_CONFIG.linkedinUrl ||
    "https://www.linkedin.com/in/lakshan-sandeepa/details/recommendations/";

  return (
    <section
      id="founder"
      className="relative w-full bg-[#DCD9D3] text-[#1A1A1A] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 border-t border-[#1A1A1A]/12">
      <div className="max-w-[1440px] mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/65">
                02 // STUDIO LEADERSHIP
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#1A1A1A] text-[#F98B1D]">
                FOUNDER LED
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.1]">
              WORK DIRECTLY WITH
              <span className="block pl-4 sm:pl-10 text-[#1A1A1A]/75">
                THE ENGINEER BUILDING IT.
              </span>
            </h2>
          </div>

          <a
            href={linkedinProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-6 self-start lg:self-auto rounded-xl bg-[#0A66C2] hover:bg-[#004182] text-white px-4 py-3 text-xs font-semibold transition-colors shadow-2xs">
            <FaLinkedin className="w-4 h-4" />
            <span>Write a Recommendation on LinkedIn</span>
            <LuArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* FOUNDER PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-0 shadow-[0_2px_12px_rgba(26,26,26,0.04)] ">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ">
            {/* Founder Portrait / Architectural Monogram Block (4 Cols) */}
            <div className="lg:col-span-4">
              <div className="relative rounded-2xl border-none border-[#1A1A1A]/12 bg-[#1A1A1A] overflow-hidden aspect-[4/3] lg:aspect-square flex flex-col items-center justify-center p-6 text-white">
                {/* Save your photo as public/founder.jpg to display it automatically */}
                {!imgError ? (
                  <img
                    src="/founder.jpg"
                    alt={`${STUDIO_CONFIG.founder} — Founder of Syncxel Studio`}
                    onError={() => setImgError(true)}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center space-y-3">
                    <div className="mx-auto w-20 h-20 rounded-2xl bg-[#F98B1D] text-[#1A1A1A] font-pixel text-2xl font-bold flex items-center justify-center">
                      LS
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#F98B1D]">
                        FOUNDER // LEAD DEV
                      </p>
                      <p className="text-sm font-bold text-white mt-0.5">
                        {STUDIO_CONFIG.founder}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom Verified Badge Overlay */}
                <div className="absolute bottom-3 left-3 right-3 rounded-3xl bg-[#1A1A1A]/90 backdrop-blur-xs border border-white/10 px-6 py-2 flex items-center justify-between text-xs">
                  <span className="font-mono text-[10px] text-[#E4E2DF]">
                    KANDY, SRI LANKA
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-[9px] text-[#F98B1D]">
                    <LuBadgeCheck className="w-3.5 h-3.5 animate-pulse" />
                    VERIFIED
                  </span>
                </div>
              </div>
            </div>

            {/* Founder Bio & Credentials (8 Cols) */}
            <div className="lg:col-span-8 space-y-5 py-3 px-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="rounded bg-[#F98B1D] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#1A1A1A]">
                    FOUNDER &amp; LEAD FRONTEND ENGINEER
                  </span>
                  <span className="font-mono text-xs text-[#1A1A1A]/60">
                    SYNCXEL STUDIO
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A1A1A]">
                  {STUDIO_CONFIG.founder}
                </h3>
              </div>

              <p className="text-xs sm:text-sm md:text-[15px] leading-relaxed text-[#1A1A1A]/80">
                I founded Syncxel Studio to bridge the gap between high-craft UI
                engineering and practical business needs. Whether building a
                WhatsApp-integrated clothing storefront for a growing boutique
                or authoring 100+ open-source React components for fellow
                developers, every project is shipped with clean architecture,
                transparent milestones, and full client ownership.
              </p>

              {/* Core Capabilities Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  "React.js & Next.js",
                  "Tailwind CSS Architecture",
                  "Framer Motion UX",
                  "E-Commerce & WhatsApp Flows",
                  "Supabase & Firebase",
                  "UI Component Systems",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-3.5 rounded-lg border border-[#1A1A1A]/10 bg-[#E4E2DF] px-3 py-1.5  text-[11px] font-semibold text-[#1A1A1A]">
                    <LuCode className="w-3.5 h-3.5 text-[#F98B1D]" />
                    {skill}
                  </span>
                ))}
              </div>

              {/* Founder Social & Portfolio Links */}
              <div className="pt-3 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-2">
                <a
                  href={linkedinProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 rounded-xl bg-[#1A1A1A] hover:bg-[#0A66C2] text-white px-6 py-2.5 text-xs font-semibold transition-colors">
                  <FaLinkedin className="w-4 h-4" />
                  <span>LinkedIn Profile</span>
                  <LuArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://github.com/lakshan-beast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 rounded-xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-white text-[#1A1A1A] px-6 py-2.5 text-xs font-semibold transition-colors">
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href="https://lakshan-sandeepa-dev.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-4 rounded-xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-white text-[#1A1A1A] px-6 py-2.5 text-xs font-semibold transition-colors">
                  <LuSparkles className="w-4 h-4 text-[#F98B1D]" />
                  <span>Developer Portfolio</span>
                  <LuArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* LINKEDIN RECOMMENDATIONS DISPLAY */}
        <div className="space-y-5 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FaLinkedin className="w-4 h-4 text-[#0A66C2]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1A1A1A]">
                LINKEDIN RECOMMENDATIONS &amp; CLIENT FEEDBACK
              </span>
            </div>

            <a
              href={linkedinRecomendation}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#1A1A1A]/75 hover:text-[#0A66C2] underline decoration-[#F98B1D] underline-offset-4 text-center">
              Verify or add a recommendation on LinkedIn ↗
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto pt-4">
            {LINKEDIN_RECOMMENDATIONS.map((rec) => (
              <div
                key={rec.id}
                className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4E2DF] text-[#F98B1D] p-1">
                      <LuQuote className="w-8 h-8" />
                    </span>

                    <a
                      href={linkedinProfile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg bg-[#0A66C2]/10 hover:bg-[#0A66C2] text-[#0A66C2] hover:text-white px-2.5 py-1 font-mono text-[10px] font-bold transition-colors">
                      <FaLinkedin className="w-3 h-3" />
                      <span>Linkedin</span>
                    </a>
                  </div>

                  <p className="px-3 text-center text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/85 italic">
                    &ldquo;{rec.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 px-2 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#1A1A1A]">
                      {rec.name}
                    </p>
                    <p className="text-[11px] text-[#1A1A1A]/65">{rec.role}</p>
                  </div>
                  <span className="font-mono text-[10px] text-[#1A1A1A]/55">
                    {rec.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ====================================================================
            FUTURE STUDIO TEAM GRID (Uncomment when adding team members)
            ====================================================================
        <div className="pt-6 border-t border-[#1A1A1A]/12 space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/70">
              03 // STUDIO TEAM
            </span>
            <span className="font-pixel text-[9px] uppercase px-2 py-0.5 rounded bg-[#1A1A1A] text-white">
              CORE COLLABORATORS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-pixel text-[9px] uppercase text-[#F98B1D]">
                      {member.role}
                    </span>
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1A1A1A]/60 hover:text-[#0A66C2]"
                    >
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1A1A]">
                    {member.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1A1A1A]/75">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10 flex flex-wrap gap-1.5">
                  {member.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded bg-[#E4E2DF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1A1A1A]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        ==================================================================== */}
      </div>
    </section>
  );
}
