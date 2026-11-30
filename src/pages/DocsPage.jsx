// import { useMemo, useState } from "react";
// import SEO from "../components/common/SEO";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiOutlineBookOpen,
//   HiOutlineMagnifyingGlass,
//   HiOutlineXMark,
// } from "react-icons/hi2";

// import { docsCategories } from "../data/docsNavigation";
// import DocsSidebar from "../components/pages/docs/DocsSidebar";
// import DocsHome from "../components/pages/docs/DocsHome";
// import DocsCategory from "../components/pages/docs/DocsCategory";
// import DocsArticle from "../components/pages/docs/DocsArticle";

// export default function DocsPage() {
//   const shouldReduceMotion = useReducedMotion();

//   const [activeCategory, setActiveCategory] = useState(null);
//   const [activeGuide, setActiveGuide] = useState(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const selectedCategory = docsCategories.find(
//     (category) => category.id === activeCategory,
//   );

//   const selectedGuide = selectedCategory?.guides.find(
//     (guide) => guide.id === activeGuide,
//   );

//   const searchResults = useMemo(() => {
//     const query = searchQuery.trim().toLowerCase();

//     if (!query) return [];

//     return docsCategories.flatMap((category) =>
//       category.guides
//         .filter(
//           (guide) =>
//             guide.title.toLowerCase().includes(query) ||
//             guide.description.toLowerCase().includes(query) ||
//             category.label.toLowerCase().includes(query),
//         )
//         .map((guide) => ({
//           ...guide,
//           categoryId: category.id,
//           categoryLabel: category.label,
//         })),
//     );
//   }, [searchQuery]);

//   const openCategory = (categoryId) => {
//     setActiveCategory(categoryId);
//     setActiveGuide(null);
//     setSearchQuery("");
//     setSidebarOpen(false);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const openGuide = (categoryId, guideId) => {
//     setActiveCategory(categoryId);
//     setActiveGuide(guideId);
//     setSearchQuery("");
//     setSidebarOpen(false);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const goHome = () => {
//     setActiveCategory(null);
//     setActiveGuide(null);
//     setSearchQuery("");
//     setSidebarOpen(false);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const pageTitle = selectedGuide
//     ? selectedGuide.title
//     : selectedCategory
//       ? selectedCategory.label
//       : "Documentation";

//   return (
//     <>
//       <SEO
//         title="Documentation & Developer Guides | SyncXel"
//         description="Explore SyncXel documentation and practical developer guides to install, customize and integrate UI components, UI packs and website templates into your projects."
//         path="/docs"
//       />

//       <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white mt-20">
//         <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
//           <div className="flex min-h-[calc(100vh-80px)] gap-0">
//             <DocsSidebar
//               categories={docsCategories}
//               activeCategory={activeCategory}
//               activeGuide={activeGuide}
//               onHome={goHome}
//               onCategory={openCategory}
//               onGuide={openGuide}
//               isOpen={sidebarOpen}
//               onClose={() => setSidebarOpen(false)}
//             />

//             <div className="min-w-0 flex-1 lg:pl-9">
//               <div className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90 lg:hidden">
//                 <div className="flex items-center gap-3">
//                   <button
//                     type="button"
//                     onClick={() => setSidebarOpen(true)}
//                     className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
//                     aria-label="Open documentation sidebar">
//                     <HiOutlineBookOpen className="h-5 w-5" />
//                   </button>

//                   <div className="min-w-0 flex-1">
//                     <p className="truncate text-sm font-semibold">
//                       {pageTitle}
//                     </p>
//                     <p className="text-xs text-slate-500 dark:text-slate-400">
//                       SyncXel Documentation
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               <div className="mx-auto max-w-5xl py-8 sm:py-10 lg:py-14">
//                 <div className="relative mb-8">
//                   <div className="flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-900/70">
//                     <HiOutlineMagnifyingGlass className="h-5 w-5 shrink-0 text-slate-400" />

//                     <input
//                       type="search"
//                       value={searchQuery}
//                       onChange={(event) => setSearchQuery(event.target.value)}
//                       placeholder="Search documentation..."
//                       className="h-full w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
//                     />

//                     {searchQuery && (
//                       <button
//                         type="button"
//                         onClick={() => setSearchQuery("")}
//                         className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
//                         aria-label="Clear search">
//                         <HiOutlineXMark className="h-4 w-4" />
//                       </button>
//                     )}

//                     <kbd className="hidden rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-medium text-slate-400 dark:border-slate-700 dark:bg-slate-800 sm:block">
//                       SEARCH
//                     </kbd>
//                   </div>

//                   {searchQuery.trim() && (
//                     <div className="absolute left-0 right-0 top-14 z-40 max-h-105 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
//                       {searchResults.length > 0 ? (
//                         searchResults.map((result) => (
//                           <button
//                             key={`${result.categoryId}-${result.id}`}
//                             type="button"
//                             onClick={() =>
//                               openGuide(result.categoryId, result.id)
//                             }
//                             className="flex w-full flex-col gap-1 rounded-xl px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800">
//                             <span className="text-sm font-semibold">
//                               {result.title}
//                             </span>
//                             <span className="text-xs text-slate-500 dark:text-slate-400">
//                               {result.categoryLabel} · {result.description}
//                             </span>
//                           </button>
//                         ))
//                       ) : (
//                         <div className="px-4 py-8 text-center">
//                           <p className="text-sm font-semibold">
//                             No results found
//                           </p>
//                           <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
//                             Try searching with a different keyword.
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 <motion.div
//                   key={`${activeCategory || "home"}-${activeGuide || "overview"}`}
//                   initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3, ease: "easeOut" }}>
//                   {selectedGuide && selectedCategory ? (
//                     <DocsArticle
//                       category={selectedCategory}
//                       guide={selectedGuide}
//                       onBack={() => {
//                         setActiveGuide(null);
//                         window.scrollTo({ top: 0, behavior: "smooth" });
//                       }}
//                       onNavigate={openGuide}
//                     />
//                   ) : selectedCategory ? (
//                     <DocsCategory
//                       category={selectedCategory}
//                       onGuide={openGuide}
//                       onHome={goHome}
//                     />
//                   ) : (
//                     <DocsHome
//                       categories={docsCategories}
//                       onCategory={openCategory}
//                       onGuide={openGuide}
//                     />
//                   )}
//                 </motion.div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }

import React, { useMemo, useState } from "react";
import SEO from "../components/common/SEO";
import { motion, useReducedMotion } from "framer-motion";
import {
  HiOutlineBookOpen,
  HiOutlineMagnifyingGlass,
  HiOutlineXMark,
} from "react-icons/hi2";

import { docsCategories } from "../data/docsNavigation";
import DocsSidebar from "../components/pages/docs/DocsSidebar";
import DocsHome from "../components/pages/docs/DocsHome";
import DocsCategory from "../components/pages/docs/DocsCategory";
import DocsArticle from "../components/pages/docs/DocsArticle";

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
