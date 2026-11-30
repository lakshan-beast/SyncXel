// import { useMemo } from "react";
// import {
//   HiOutlineArrowLeft,
//   HiOutlineArrowRight,
//   HiOutlineCheckCircle,
//   HiOutlineClipboard,
// } from "react-icons/hi2";

// const levelStyles = {
//   Beginner:
//     "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
//   Intermediate:
//     "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
//   Advanced:
//     "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400",
// };

// export default function DocsArticle({
//   category,
//   guide,
//   onBack,
//   onNavigate,
// }) {
//   const allGuides = category.guides;
//   const currentIndex = allGuides.findIndex(
//     (item) => item.id === guide.id
//   );

//   const previousGuide =
//     currentIndex > 0 ? allGuides[currentIndex - 1] : null;

//   const nextGuide =
//     currentIndex < allGuides.length - 1
//       ? allGuides[currentIndex + 1]
//       : null;

//   const sections = useMemo(
//     () => [
//       { id: "overview", title: "Overview" },
//       { id: "getting-started", title: "Getting Started" },
//       { id: "implementation", title: "Implementation" },
//       { id: "next-steps", title: "Next Steps" },
//     ],
//     []
//   );

//   const copyText = async (text) => {
//     try {
//       await navigator.clipboard.writeText(text);
//     } catch {
//       // Clipboard access may be unavailable in insecure contexts.
//     }
//   };

//   return (
//     <div>
//       <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-slate-400">
//         <button
//           type="button"
//           onClick={onBack}
//           className="transition hover:text-blue-600 dark:hover:text-blue-400"
//         >
//           Documentation
//         </button>
//         <span>/</span>
//         <span>{category.label}</span>
//         <span>/</span>
//         <span className="max-w-[180px] truncate font-medium text-slate-600 dark:text-slate-300">
//           {guide.title}
//         </span>
//       </div>

//       <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,1fr)_190px]">
//         <article className="min-w-0">
//           <header className="border-b border-slate-200 pb-8 dark:border-slate-800">
//             <div className="mb-4 flex flex-wrap items-center gap-2">
//               <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
//                 {category.label}
//               </span>
//               <span
//                 className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
//                   levelStyles[guide.level] || levelStyles.Beginner
//                 }`}
//               >
//                 {guide.level}
//               </span>
//             </div>

//             <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
//               {guide.title}
//             </h1>

//             <p className="mt-4 text-sm leading-7 text-slate-500 dark:text-slate-400">
//               {guide.description}
//             </p>

//             <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
//               <span>SyncXel Documentation</span>
//               <span>•</span>
//               <span>Development Guide</span>
//             </div>
//           </header>

//           <div className="docs-article-content space-y-10 py-8">
//             <section id="overview" className="scroll-mt-28">
//               <h2 className="text-xl font-bold">Overview</h2>
//               <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
//                 This guide is part of the SyncXel developer documentation.
//                 Detailed instructions, explanations and practical examples
//                 for this topic will be added to this article.
//               </p>
//             </section>

//             <section id="getting-started" className="scroll-mt-28">
//               <h2 className="text-xl font-bold">Getting Started</h2>
//               <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
//                 Before following this guide, make sure your project is
//                 installed correctly and the required development tools
//                 are available.
//               </p>
//             </section>

//             <section id="implementation" className="scroll-mt-28">
//               <h2 className="text-xl font-bold">Implementation</h2>
//               <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
//                 Step-by-step implementation instructions and code examples
//                 will be displayed here when the article data is connected.
//               </p>

//               <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220]">
//                 <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
//                   <div className="flex items-center gap-2">
//                     <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
//                     <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
//                     <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
//                     <span className="ml-2 text-[11px] text-slate-400">
//                       Example
//                     </span>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => copyText("// Your code example goes here")}
//                     className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] text-slate-400 transition hover:bg-white/10 hover:text-white"
//                   >
//                     <HiOutlineClipboard className="h-3.5 w-3.5" />
//                     Copy
//                   </button>
//                 </div>

//                 <pre className="overflow-x-auto p-5 text-xs leading-7 text-blue-200">
//                   <code>{"// Your code example goes here"}</code>
//                 </pre>
//               </div>
//             </section>

//             <section id="next-steps" className="scroll-mt-28">
//               <h2 className="text-xl font-bold">Next Steps</h2>
//               <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
//                 Continue exploring related guides to learn more about
//                 configuring and improving your project.
//               </p>
//             </section>
//           </div>

//           <div className="grid gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-2">
//             {previousGuide ? (
//               <button
//                 type="button"
//                 onClick={() =>
//                   onNavigate(category.id, previousGuide.id)
//                 }
//                 className="rounded-2xl border border-slate-200 p-4 text-left transition hover:border-blue-300 dark:border-slate-800 dark:hover:border-blue-500/40"
//               >
//                 <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
//                   <HiOutlineArrowLeft className="h-3.5 w-3.5" />
//                   Previous Guide
//                 </span>
//                 <span className="mt-2 block text-sm font-semibold">
//                   {previousGuide.title}
//                 </span>
//               </button>
//             ) : (
//               <div />
//             )}

//             {nextGuide && (
//               <button
//                 type="button"
//                 onClick={() =>
//                   onNavigate(category.id, nextGuide.id)
//                 }
//                 className="rounded-2xl border border-slate-200 p-4 text-right transition hover:border-blue-300 dark:border-slate-800 dark:hover:border-blue-500/40"
//               >
//                 <span className="flex items-center justify-end gap-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
//                   Next Guide
//                   <HiOutlineArrowRight className="h-3.5 w-3.5" />
//                 </span>
//                 <span className="mt-2 block text-sm font-semibold">
//                   {nextGuide.title}
//                 </span>
//               </button>
//             )}
//           </div>
//         </article>

//         <aside className="hidden xl:block">
//           <div className="sticky top-10">
//             <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
//               On This Page
//             </p>

//             <nav className="space-y-3 border-l border-slate-200 pl-4 dark:border-slate-800">
//               {sections.map((section) => (
//                 <a
//                   key={section.id}
//                   href={`#${section.id}`}
//                   className="block text-xs text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
//                 >
//                   {section.title}
//                 </a>
//               ))}
//             </nav>

//             <div className="mt-8 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
//               <HiOutlineCheckCircle className="h-5 w-5 text-blue-500" />
//               <p className="mt-3 text-xs font-semibold">
//                 Was this guide helpful?
//               </p>
//               <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
//                 Feedback options can be connected when we finalize the
//                 documentation data.
//               </p>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </div>
//   );
// }

import React, { useMemo, useState } from "react";
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineClipboard,
  HiCheck,
  HiOutlineLightBulb,
} from "react-icons/hi2";

const levelStyles = {
  Beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  Intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  Advanced: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

function CodeBlock({ filename = "terminal", code, blockId, copiedId, onCopy }) {
  const isCopied = copiedId === blockId;

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#070709]">
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0B0B0E] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ml-1.5 font-mono text-[11px] text-zinc-400">
            {filename}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onCopy(blockId, code)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
            isCopied
              ? "border-emerald-400 bg-emerald-400 text-[#050507]"
              : "border-white/10 bg-[#070709] text-zinc-300 hover:border-emerald-500/40 hover:text-emerald-300"
          }`}>
          {isCopied ? (
            <>
              <HiCheck className="h-3.5 w-3.5" />
              Copied
            </>
          ) : (
            <>
              <HiOutlineClipboard className="h-3.5 w-3.5 text-emerald-400" />
              Copy
            </>
          )}
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-200/90 sm:p-5">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function DocsArticle({ category, guide, onBack, onNavigate }) {
  const [copiedId, setCopiedId] = useState(null);
  const [activeAnchor, setActiveAnchor] = useState("overview");

  const allGuides = category.guides;
  const currentIndex = allGuides.findIndex((item) => item.id === guide.id);

  const previousGuide = currentIndex > 0 ? allGuides[currentIndex - 1] : null;
  const nextGuide =
    currentIndex < allGuides.length - 1 ? allGuides[currentIndex + 1] : null;

  // Automatically uses guide.sections if added later in data/docs/*.js, otherwise uses default structure
  const hasCustomSections =
    Array.isArray(guide.sections) && guide.sections.length > 0;

  const sections = useMemo(() => {
    if (hasCustomSections) {
      return guide.sections.map((sec, idx) => ({
        id: sec.id || `section-${idx + 1}`,
        title: sec.title,
      }));
    }
    return [
      { id: "overview", title: "Overview" },
      { id: "getting-started", title: "Getting Started" },
      { id: "implementation", title: "Implementation" },
      { id: "next-steps", title: "Next Steps" },
    ];
  }, [hasCustomSections, guide.sections]);

  const copyText = async (blockId, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(blockId);
      setTimeout(() => {
        setCopiedId((curr) => (curr === blockId ? null : curr));
      }, 1800);
    } catch {
      // Clipboard access may be unavailable in insecure contexts
    }
  };

  return (
    <div className="pb-16">
      {/* Breadcrumb Bar */}
      <div className="mb-7 flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500">
        <button
          type="button"
          onClick={onBack}
          className="transition-colors hover:text-emerald-400">
          Docs
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={onBack}
          className="transition-colors hover:text-emerald-400">
          {category.label}
        </button>
        <span>/</span>
        <span className="max-w-[200px] truncate font-medium text-zinc-300">
          {guide.title}
        </span>
      </div>

      {/* 2-Column Article + Right "On This Page" TOC */}
      <div className="grid grid-cols-1 gap-12 xl:grid-cols-[minmax(0,1fr)_200px]">
        <article className="min-w-0">
          {/* Article Header */}
          <header className="border-b border-white/[0.08] pb-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                {category.label}
              </span>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold ${
                  levelStyles[guide.level] || levelStyles.Beginner
                }`}>
                {guide.level}
              </span>
            </div>

            <h1 className="font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
              {guide.title}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {guide.description}
            </p>
          </header>

          {/* Article Body: Renders custom sections when connected later, or clean fallback now */}
          {hasCustomSections ? (
            <div className="docs-article-content space-y-10 py-8">
              {guide.sections.map((section, idx) => {
                const secId = section.id || `section-${idx + 1}`;
                return (
                  <section key={secId} id={secId} className="scroll-mt-28">
                    <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                      {section.title}
                    </h2>

                    {section.content && (
                      <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                        {section.content}
                      </p>
                    )}

                    {section.code && (
                      <CodeBlock
                        filename={section.filename || "example.jsx"}
                        code={section.code}
                        blockId={secId}
                        copiedId={copiedId}
                        onCopy={copyText}
                      />
                    )}

                    {section.tip && (
                      <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-4 shadow-[0_0_30px_-15px_rgba(16,185,129,0.4)]">
                        <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                          <HiOutlineLightBulb className="h-4 w-4 text-emerald-400" />
                          Tip
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                          {section.tip}
                        </p>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="docs-article-content space-y-10 py-8">
              <section id="overview" className="scroll-mt-28">
                <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                  Overview
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                  This guide is part of the Syncxel Studio developer
                  documentation. Follow the setup steps below to integrate
                  components, Tailwind styles, and Framer Motion animations into
                  your React project.
                </p>
              </section>

              <section id="getting-started" className="scroll-mt-28">
                <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                  1. Install Dependencies
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                  Ensure Framer Motion and React Icons are installed in your
                  React + Tailwind CSS workspace before copying components.
                </p>

                <CodeBlock
                  filename="terminal"
                  code="npm install framer-motion react-icons"
                  blockId="install-deps"
                  copiedId={copiedId}
                  onCopy={copyText}
                />

                {/* Glowing Emerald Tip Callout */}
                <div className="mt-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-4 shadow-[0_0_30px_-15px_rgba(16,185,129,0.4)]">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    <HiOutlineLightBulb className="h-4 w-4 text-emerald-400" />
                    Tip
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-200 sm:text-sm">
                    All Syncxel Studio components work out of the box with
                    Tailwind CSS v3 &amp; v4 without extra plugin configuration.
                  </p>
                </div>
              </section>

              <section id="implementation" className="scroll-mt-28">
                <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                  2. Implementation Example
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                  Import the component into your page or layout and customize
                  props and Tailwind classes to match your brand palette.
                </p>

                <CodeBlock
                  filename="App.jsx"
                  code={
                    guide.code ||
                    `import { motion } from "framer-motion";\n\nexport default function Example() {\n  return (\n    <motion.div\n      initial={{ opacity: 0, y: 12 }}\n      animate={{ opacity: 1, y: 0 }}\n      className="rounded-2xl border border-white/10 bg-[#0B0B0E] p-6"\n    >\n      {/* Syncxel Studio Component */}\n    </motion.div>\n  );\n}`
                  }
                  blockId="impl-code"
                  copiedId={copiedId}
                  onCopy={copyText}
                />
              </section>

              <section id="next-steps" className="scroll-mt-28">
                <h2 className="font-heading text-xl font-bold text-[#FAFAFA]">
                  Next Steps
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                  Continue exploring related guides in{" "}
                  <span className="font-semibold text-zinc-200">
                    {category.label}
                  </span>{" "}
                  to configure deployment, authentication, and production
                  optimizations.
                </p>
              </section>
            </div>
          )}

          {/* Previous / Next Navigation Cards */}
          <div className="grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
            {previousGuide ? (
              <button
                type="button"
                onClick={() => onNavigate(category.id, previousGuide.id)}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4 text-left transition-all hover:border-emerald-500/40 hover:bg-[#0F0F14]">
                <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-emerald-400">
                  <HiOutlineArrowLeft className="h-3.5 w-3.5" />
                  Previous Guide
                </span>
                <span className="mt-2 block font-heading text-sm font-bold text-[#FAFAFA]">
                  {previousGuide.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextGuide && (
              <button
                type="button"
                onClick={() => onNavigate(category.id, nextGuide.id)}
                className="group rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4 text-right transition-all hover:border-emerald-500/40 hover:bg-[#0F0F14]">
                <span className="flex items-center justify-end gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 group-hover:text-emerald-400">
                  Next Guide
                  <HiOutlineArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-2 block font-heading text-sm font-bold text-[#FAFAFA]">
                  {nextGuide.title}
                </span>
              </button>
            )}
          </div>
        </article>

        {/* Right Sticky "On This Page" TOC */}
        <aside className="hidden xl:block">
          <div className="sticky top-28">
            <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              On This Page
            </p>

            <nav className="space-y-2.5 border-l border-white/[0.08] pl-4">
              {sections.map((section) => {
                const isSelected = activeAnchor === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setActiveAnchor(section.id)}
                    className={`relative block text-xs transition-colors ${
                      isSelected
                        ? "font-semibold text-emerald-400"
                        : "text-zinc-500 hover:text-zinc-200"
                    }`}>
                    {isSelected && (
                      <span className="absolute -left-[17px] top-0 bottom-0 w-[2px] rounded-full bg-emerald-400" />
                    )}
                    {section.title}
                  </a>
                );
              })}
            </nav>

            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0B0B0E] p-4">
              <HiOutlineCheckCircle className="h-5 w-5 text-emerald-400" />
              <p className="mt-2.5 font-heading text-xs font-bold text-[#FAFAFA]">
                Syncxel Studio Docs
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-500">
                Built for fast React, Tailwind CSS, and Framer Motion workflows.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
