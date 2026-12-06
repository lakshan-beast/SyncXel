import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LuEye, LuX, LuChevronsRight, LuLayoutTemplate } from "react-icons/lu";
import { VISUAL_CONCEPTS } from "../../../data/projectsData";

function ConceptPreviewFrame({ concept, failedImg, onImgError }) {
  if (!failedImg && concept.imageUrl) {
    return (
      <img
        src={concept.imageUrl}
        alt={concept.title}
        onError={onImgError}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
      />
    );
  }

  // Image file එක තාම නැත්නම් crisp architectural wireframe preview එකක් පෙන්නනවා
  return (
    <div className="w-full h-full bg-[#1A1A1A] p-5 flex flex-col justify-between text-white select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F98B1D]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-white/55">
          UI CONCEPT CANVAS
        </span>
      </div>

      <div className="my-auto py-4 space-y-2.5">
        <span className="inline-block rounded bg-[#F98B1D]/20 px-2 py-0.5 font-mono text-[8px] uppercase text-[#F98B1D]">
          {concept.niche}
        </span>
        <p className="text-base font-bold leading-snug text-white">
          {concept.title}
        </p>
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-12 rounded-lg bg-white/8 border border-white/10" />
          <div className="h-12 rounded-lg bg-white/8 border border-white/10" />
          <div className="h-12 rounded-lg bg-[#F98B1D]/25 border border-[#F98B1D]/40" />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-white/50 pt-2 border-t border-white/10">
        <span>{concept.aesthetic}</span>
        <LuLayoutTemplate className="w-3.5 h-3.5 text-[#F98B1D]" />
      </div>
    </div>
  );
}

export default function VisualConceptsSection() {
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const markImgFailed = (id) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="visual-concepts"
      className="relative w-full bg-[#DCD9D3] text-[#1A1A1A] py-16 sm:py-24 px-5 sm:px-10 lg:px-14 border-t border-[#1A1A1A]/12">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#1A1A1A]/65">
                OPTION 03 // DESIGN GALLERY
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#F98B1D] text-[#1A1A1A]">
                VISUAL CONCEPTS
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.1]">
              PICK A DESIGN STYLE.
              <span className="block pl-4 sm:pl-10 text-[#1A1A1A]/75">
                WE ENGINEER IT LIVE.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
            Preview curated layout concepts across retail, hospitality, and
            service niches. Select any visual direction and we will build it
            into a live responsive site.
          </p>
        </div>

        {/* Concept Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VISUAL_CONCEPTS.map((concept, idx) => (
            <motion.div
              key={concept.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group rounded-2xl border border-[#1A1A1A]/12 bg-[#F3F1ED] overflow-hidden flex flex-col justify-between shadow-[0_2px_10px_rgba(26,26,26,0.03)]">
              <div>
                {/* Preview Thumbnail Frame */}
                <button
                  type="button"
                  onClick={() => setSelectedConcept(concept)}
                  className="relative w-full aspect-square overflow-hidden border-b border-[#1A1A1A]/10 block text-left cursor-pointer">
                  <ConceptPreviewFrame
                    concept={concept}
                    failedImg={Boolean(failedImages[concept.id])}
                    onImgError={() => markImgFailed(concept.id)}
                  />

                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-2.5 rounded-3xl text-[#1A1A1A]/90 bg-white px-4 py-1.5 text-[9px] uppercase tracking-wider opacity-95 group-hover:bg-[#F98B1D] group-hover:text-[#1A1A1A] transition-colors">
                    <LuEye className="w-3.5 h-3.5" />
                    <span>PREVIEW</span>
                  </span>
                </button>

                {/* Card Copy */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[10px] font-bold text-[#F98B1D]">
                      {concept.code}
                    </span>
                    <span className="font-mono text-[10px] text-[#1A1A1A]/60">
                      {concept.niche}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-[#1A1A1A]">
                    {concept.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#1A1A1A]/75">
                    {concept.summary}
                  </p>
                </div>
              </div>

              {/* Card Action */}
              <div className="px-6 pb-6 pt-2">
                <Link
                  to={`/contact?option=visual-concept&ref=${encodeURIComponent(
                    concept.title,
                  )}`}
                  className="group/btn w-full inline-flex items-center justify-between rounded-3xl border border-[#1A1A1A]/15 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] font-mono text-[10px] uppercase tracking-wider px-6 py-3 transition-colors">
                  <span>BUILD THIS CONCEPT</span>
                  <LuChevronsRight className="w-4 h-4 text-[#F98B1D]" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX PREVIEW MODAL */}
      <AnimatePresence>
        {selectedConcept && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedConcept(null)}
              className="fixed inset-0 bg-[#1A1A1A]/65 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="relative z-10 w-full max-w-3xl rounded-2xl border border-[#1A1A1A]/20 bg-[#F3F1ED] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#F98B1D]">
                    {selectedConcept.code} • {selectedConcept.niche}
                  </span>
                  <h3 className="text-lg font-bold text-[#1A1A1A]">
                    {selectedConcept.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedConcept(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A1A1A] text-white hover:bg-[#F98B1D] hover:text-[#1A1A1A] transition-colors cursor-pointer">
                  <LuX className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-square sm:aspect-video w-full bg-[#1A1A1A]">
                <ConceptPreviewFrame
                  concept={selectedConcept}
                  failedImg={Boolean(failedImages[selectedConcept.id])}
                  onImgError={() => markImgFailed(selectedConcept.id)}
                />
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#E4E2DF]">
                <p className="text-xs text-[#1A1A1A]/80 max-w-md">
                  {selectedConcept.summary}
                </p>

                <Link
                  to={`/contact?option=visual-concept&ref=${encodeURIComponent(
                    selectedConcept.title,
                  )}`}
                  onClick={() => setSelectedConcept(null)}
                  className="group shrink-0 inline-flex items-center justify-between gap-5 rounded-3xl bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[10px] uppercase tracking-wider pl-6 pr-1.5 py-1.5 transition-colors">
                  <span>BUILD THIS STYLE</span>
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#1A1A1A]">
                    <LuChevronsRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
