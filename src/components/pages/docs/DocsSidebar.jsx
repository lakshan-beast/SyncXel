// import { HiOutlineBookOpen, HiOutlineChevronDown, HiOutlineXMark } from "react-icons/hi2";
// import { useState } from "react";

// export default function DocsSidebar({
//   categories,
//   activeCategory,
//   activeGuide,
//   onHome,
//   onCategory,
//   onGuide,
//   isOpen,
//   onClose,
// }) {
//   const [expandedCategories, setExpandedCategories] = useState([
//     "quick-start",
//     "products",
//   ]);

//   const toggleCategory = (id) => {
//     setExpandedCategories((current) =>
//       current.includes(id)
//         ? current.filter((item) => item !== id)
//         : [...current, id]
//     );
//   };

//   return (
//     <>
//       {isOpen && (
//         <button
//           type="button"
//           aria-label="Close sidebar"
//           onClick={onClose}
//           className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
//         />
//       )}

//       <aside
//         className={`fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:w-[260px] lg:shrink-0 lg:translate-x-0 lg:border-r-0 lg:bg-transparent lg:dark:bg-transparent ${
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800 lg:hidden">
//           <span className="text-sm font-bold">Documentation</span>
//           <button
//             type="button"
//             onClick={onClose}
//             className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
//             aria-label="Close sidebar"
//           >
//             <HiOutlineXMark className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="docs-sidebar-scroll flex-1 overflow-y-auto px-4 py-7 lg:pr-5">
//           <button
//             type="button"
//             onClick={onHome}
//             className={`mb-7 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${
//               !activeCategory
//                 ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
//                 : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
//             }`}
//           >
//             <HiOutlineBookOpen className="h-5 w-5" />
//             Documentation Home
//           </button>

//           <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
//             Browse Documentation
//           </div>

//           <nav className="space-y-1">
//             {categories.map((category) => {
//               const Icon = category.icon;
//               const isActive = activeCategory === category.id;
//               const isExpanded = expandedCategories.includes(category.id);

//               return (
//                 <div key={category.id}>
//                   <div
//                     className={`group flex items-center gap-1 rounded-xl transition ${
//                       isActive
//                         ? "bg-blue-50 dark:bg-blue-500/10"
//                         : "hover:bg-slate-100 dark:hover:bg-slate-900"
//                     }`}
//                   >
//                     <button
//                       type="button"
//                       onClick={() => onCategory(category.id)}
//                       className={`flex min-w-0 flex-1 items-center gap-3 px-3 py-2.5 text-left text-[13px] font-medium ${
//                         isActive
//                           ? "text-blue-700 dark:text-blue-400"
//                           : "text-slate-600 dark:text-slate-400"
//                       }`}
//                     >
//                       <Icon className="h-[17px] w-[17px] shrink-0" />
//                       <span className="truncate">{category.label}</span>
//                     </button>

//                     <button
//                       type="button"
//                       onClick={() => toggleCategory(category.id)}
//                       className="mr-2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
//                       aria-label={`Toggle ${category.label}`}
//                     >
//                       <HiOutlineChevronDown
//                         className={`h-3.5 w-3.5 transition-transform ${
//                           isExpanded ? "rotate-180" : ""
//                         }`}
//                       />
//                     </button>
//                   </div>

//                   {isExpanded && (
//                     <div className="ml-5 mt-1 space-y-1 border-l border-slate-200 pl-3 dark:border-slate-800">
//                       {category.guides.map((guide) => (
//                         <button
//                           key={guide.id}
//                           type="button"
//                           onClick={() => onGuide(category.id, guide.id)}
//                           className={`block w-full rounded-lg px-3 py-2 text-left text-xs transition ${
//                             activeGuide === guide.id &&
//                             activeCategory === category.id
//                               ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
//                               : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
//                           }`}
//                         >
//                           {guide.title}
//                         </button>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </nav>

//           <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 dark:border-blue-500/20 dark:bg-blue-500/5">
//             <p className="text-sm font-semibold text-slate-900 dark:text-white">
//               Need a hand?
//             </p>
//             <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
//               Can't find what you're looking for? Get in touch with SyncXel.
//             </p>
//             <a
//               href="https://t.me/lakshan_dev"
//               target="_blank"
//               rel="noreferrer"
//               className="mt-3 inline-flex text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
//             >
//               Contact Support →
//             </a>
//           </div>
//         </div>
//       </aside>
//     </>
//   );
// }

import React, { useMemo, useState } from "react";
import SEO from "../../common/SEO";
import { motion, useReducedMotion } from "framer-motion";
import {
  HiOutlineBookOpen,
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
} from "react-icons/hi2";

import { docsCategories } from "../../../data/docsNavigation";
import DocsSidebar from "../docs/DocsSidebar";
import DocsHome from "../docs/DocsHome";
import DocsCategory from "../docs/DocsCategory";
import DocsArticle from "../docs/DocsArticle";

export default function DocsPage() {
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState(null);
  const [activeGuide, setActiveGuide] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const selectedCategory = docsCategories.find(
    (category) => category.id === activeCategory,
  );

  const selectedGuide = selectedCategory?.guides.find(
    (guide) => guide.id === activeGuide,
  );

  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return docsCategories.flatMap((category) =>
      category.guides
        .filter(
          (guide) =>
            guide.title.toLowerCase().includes(query) ||
            guide.description.toLowerCase().includes(query) ||
            category.label.toLowerCase().includes(query),
        )
        .map((guide) => ({
          ...guide,
          categoryId: category.id,
          categoryLabel: category.label,
        })),
    );
  }, [searchQuery]);

  const openCategory = (categoryId) => {
    setActiveCategory(categoryId);
    setActiveGuide(null);
    setSearchQuery("");
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openGuide = (categoryId, guideId) => {
    setActiveCategory(categoryId);
    setActiveGuide(guideId);
    setSearchQuery("");
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    setActiveCategory(null);
    setActiveGuide(null);
    setSearchQuery("");
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const pageTitle = selectedGuide
    ? selectedGuide.title
    : selectedCategory
      ? selectedCategory.label
      : "Documentation";

  return (
    <>
      <SEO
        title="Documentation & Developer Guides | Syncxel Studio"
        description="Explore Syncxel Studio documentation and practical developer guides to install, customize, and integrate React UI components, UI packs, and templates."
        path="/docs"
      />

      <main className="relative isolate min-h-screen bg-[#050507] pt-24 text-[#FAFAFA] sm:pt-28">
        {/* Subtle Architectural Top Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-20 h-[420px] bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_45%,transparent_100%)]"
        />

        <div className="mx-auto max-w-[1480px] px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-[calc(100vh-7rem)] gap-0">
            {/* Left Sticky Navigation Sidebar */}
            <DocsSidebar
              categories={docsCategories}
              activeCategory={activeCategory}
              activeGuide={activeGuide}
              onHome={goHome}
              onCategory={openCategory}
              onGuide={openGuide}
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />

            {/* Main Content Area */}
            <div className="min-w-0 flex-1 lg:border-l lg:border-white/[0.07] lg:pl-10">
              {/* Mobile Sticky Drawer Trigger Bar */}
              <div className="sticky top-20 z-30 -mx-4 border-b border-white/[0.08] bg-[#050507]/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:hidden">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0B0E] text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
                    aria-label="Open documentation sidebar">
                    <HiOutlineBookOpen className="h-4 w-4" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#FAFAFA]">
                      {pageTitle}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-500">
                      Syncxel Studio Docs
                    </p>
                  </div>
                </div>
              </div>

              <div className="mx-auto max-w-5xl py-8 sm:py-10">
                {/* Search Bar */}
                <div className="relative mb-8">
                  <div className="flex h-11 items-center gap-3 rounded-xl border border-white/[0.09] bg-[#0B0B0E] px-4 transition-all focus-within:border-emerald-400/60 focus-within:ring-4 focus-within:ring-emerald-500/10">
                    <HiOutlineMagnifyingGlass className="h-4 w-4 shrink-0 text-zinc-500" />

                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      placeholder="Search docs, guides, setup instructions..."
                      className="h-full w-full bg-transparent text-xs text-[#FAFAFA] outline-none placeholder:text-zinc-500 sm:text-sm"
                    />

                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="rounded-lg p-1 text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                        aria-label="Clear search">
                        <HiOutlineXMark className="h-4 w-4" />
                      </button>
                    )}

                    <kbd className="hidden rounded-md border border-white/10 bg-[#050507] px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-500 sm:block">
                      DOCS
                    </kbd>
                  </div>

                  {/* Instant Search Results Dropdown */}
                  {searchQuery.trim() && (
                    <div className="absolute left-0 right-0 top-13 z-40 max-h-96 overflow-y-auto rounded-2xl border border-white/10 bg-[#0B0B0E]/95 p-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
                      {searchResults.length > 0 ? (
                        searchResults.map((result) => (
                          <button
                            key={`${result.categoryId}-${result.id}`}
                            type="button"
                            onClick={() =>
                              openGuide(result.categoryId, result.id)
                            }
                            className="flex w-full flex-col gap-1 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/[0.04]">
                            <span className="text-xs font-semibold text-[#FAFAFA] sm:text-sm">
                              {result.title}
                            </span>
                            <span className="text-xs text-[#A1A1AA]">
                              <span className="font-mono text-[11px] text-emerald-400">
                                {result.categoryLabel}
                              </span>{" "}
                              · {result.description}
                            </span>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-8 text-center">
                          <p className="text-sm font-semibold text-[#FAFAFA]">
                            No results found
                          </p>
                          <p className="mt-1 text-xs text-zinc-500">
                            Try searching with a different keyword.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Dynamic View: Article / Category / Docs Home */}
                <motion.div
                  key={`${activeCategory || "home"}-${activeGuide || "overview"}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}>
                  {selectedGuide && selectedCategory ? (
                    <DocsArticle
                      category={selectedCategory}
                      guide={selectedGuide}
                      onBack={() => {
                        setActiveGuide(null);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      onNavigate={openGuide}
                    />
                  ) : selectedCategory ? (
                    <DocsCategory
                      category={selectedCategory}
                      onGuide={openGuide}
                      onHome={goHome}
                    />
                  ) : (
                    <DocsHome
                      categories={docsCategories}
                      onCategory={openCategory}
                      onGuide={openGuide}
                    />
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
