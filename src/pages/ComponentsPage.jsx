// import React, { useMemo, useState } from "react";

// import HubHeader from "../components/pages/components/ComponentsHubHeader";
// import FreeComponentsTab from "../components/pages/components/FreeComponentTab";

// import { freeComponentsData } from "../data/free/freeIndex";

// export default function ComponentsPage() {
//   const [activeCategory, setActiveCategory] = useState("Buttons");
//   const [cardTabs, setCardTabs] = useState({});
//   const [copiedId, setCopiedId] = useState(null);

//   // Get unique categories
//   const categories = useMemo(() => {
//     const uniqueCategories = [
//       ...new Set(freeComponentsData.map((item) => item.category)),
//     ];

//     return ["All", ...uniqueCategories];
//   }, []);

//   // Filter components by category
//   const filteredFreeComponents = useMemo(() => {
//     if (activeCategory === "All") {
//       return freeComponentsData;
//     }

//     return freeComponentsData.filter(
//       (item) => item.category === activeCategory,
//     );
//   }, [activeCategory]);

//   // Switch between Preview and Code tabs
//   const toggleCardTab = (id, tab) => {
//     setCardTabs((prev) => ({
//       ...prev,
//       [id]: tab,
//     }));
//   };

//   // Copy component code
//   const handleCopy = async (id, code) => {
//     try {
//       await navigator.clipboard.writeText(code);
//       setCopiedId(id);

//       setTimeout(() => {
//         setCopiedId((current) => (current === id ? null : current), 2000);
//       }, 2000);
//     } catch (error) {
//       console.error("Failed to copy component code:", error);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
//       <HubHeader />

//       <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
//         <FreeComponentsTab
//           categories={categories}
//           activeCategory={activeCategory}
//           setActiveCategory={setActiveCategory}
//           filteredFreeComponents={filteredFreeComponents}
//           cardTabs={cardTabs}
//           toggleCardTab={toggleCardTab}
//           copiedId={copiedId}
//           handleCopy={handleCopy}
//         />
//       </section>
//     </main>
//   );
// }

// import React, { useMemo, useState } from "react";

// import HubHeader from "../components/pages/components/ComponentsHeader";
// import FreeComponentsTab from "../components/pages/components/FreeComponentTab";

// import { freeCategories, loadFreeComponents } from "../data/free/freeIndex";

// const ITEMS_PER_PAGE = 10;

// export default function ComponentsPage() {
//   const [activeCategory, setActiveCategory] = useState(freeCategories[0] || "");

//   const [retryKey, setRetryKey] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [cardTabs, setCardTabs] = useState({});
//   const [copiedId, setCopiedId] = useState(null);

//   // Get available categories. No "All" category.
//   // const categories = useMemo(() => {
//   //   return [
//   //     ...new Set(
//   //       freeComponentsData.map((item) => item.category).filter(Boolean),
//   //     ),
//   //   ];
//   // }, []);

//   // Filter components by selected category.
//   const filteredComponents = useMemo(() => {
//     return freeComponentsData.filter(
//       (item) => item.category === activeCategory,
//     );
//   }, [activeCategory, retryKey]);

//   // Pagination calculations.
//   const totalPages = Math.ceil(filteredComponents.length / ITEMS_PER_PAGE);

//   const paginatedComponents = useMemo(() => {
//     const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

//     return filteredComponents.slice(startIndex, startIndex + ITEMS_PER_PAGE);
//   }, [filteredComponents, currentPage]);

//   // Change category and reset pagination.
//   const handleCategoryChange = (category) => {
//     setActiveCategory(category);
//     setCurrentPage(1);
//   };

//   // Change Preview / Code tab for a component.
//   const toggleCardTab = (id, tab) => {
//     setCardTabs((prev) => ({
//       ...prev,
//       [id]: tab,
//     }));
//   };

//   // Copy component code.
//   const handleCopy = async (id, code) => {
//     try {
//       await navigator.clipboard.writeText(code);

//       setCopiedId(id);

//       setTimeout(() => {
//         setCopiedId((currentId) => (currentId === id ? null : currentId));
//       }, 2000);
//     } catch (error) {
//       console.error("Failed to copy component code:", error);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
//       <HubHeader />

//       <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
//         <FreeComponentsTab
//           onRetry={() => setRetryKey((key) => key + 1)}
//           categories={freeCategories}
//           activeCategory={activeCategory}
//           setActiveCategory={handleCategoryChange}
//           filteredFreeComponents={paginatedComponents}
//           cardTabs={cardTabs}
//           toggleCardTab={toggleCardTab}
//           copiedId={copiedId}
//           handleCopy={handleCopy}
//         />

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
//             <button
//               type="button"
//               onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
//               disabled={currentPage === 1}
//               className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-300">
//               Previous
//             </button>

//             {Array.from({ length: totalPages }, (_, index) => index + 1).map(
//               (page) => (
//                 <button
//                   key={page}
//                   type="button"
//                   onClick={() => setCurrentPage(page)}
//                   aria-current={currentPage === page ? "page" : undefined}
//                   className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
//                     currentPage === page
//                       ? "bg-blue-600 text-white"
//                       : "border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:text-slate-300"
//                   }`}>
//                   {page}
//                 </button>
//               ),
//             )}

//             <button
//               type="button"
//               onClick={() =>
//                 setCurrentPage((page) => Math.min(totalPages, page + 1))
//               }
//               disabled={currentPage === totalPages}
//               className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-300">
//               Next
//             </button>
//           </div>
//         )}

//         {/* Component count */}
//         {filteredComponents.length > 0 && (
//           <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
//             Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
//             {Math.min(currentPage * ITEMS_PER_PAGE, filteredComponents.length)}{" "}
//             of {filteredComponents.length} components
//           </p>
//         )}
//       </section>
//     </main>
//   );
// }

// import React, { useEffect, useState } from "react";
// import SEO from "../components/common/SEO";

// import HubHeader from "../components/pages/components/ComponentsHeader";
// import FreeComponentsTab from "../components/pages/components/FreeComponentTab";

// import { freeCategories, loadFreeComponents } from "../data/free/freeIndex";

// const ITEMS_PER_PAGE = 10;

// export default function ComponentsPage() {
//   const [activeCategory, setActiveCategory] = useState(freeCategories[0] || "");

//   const [components, setComponents] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [loadError, setLoadError] = useState(false);

//   const [retryKey, setRetryKey] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [cardTabs, setCardTabs] = useState({});
//   const [copiedId, setCopiedId] = useState(null);

//   // Load only the selected category.
//   useEffect(() => {
//     let isActive = true;

//     const fetchComponents = async () => {
//       setIsLoading(true);
//       setLoadError(false);
//       setComponents([]);

//       try {
//         const data = await loadFreeComponents(activeCategory);

//         if (isActive) {
//           setComponents(data);
//         }
//       } catch (error) {
//         console.error("Failed to load free components:", error);

//         if (isActive) {
//           setLoadError(true);
//         }
//       } finally {
//         if (isActive) {
//           setIsLoading(false);
//         }
//       }
//     };

//     fetchComponents();

//     return () => {
//       isActive = false;
//     };
//   }, [activeCategory, retryKey]);

//   // Pagination calculations.
//   const totalPages = Math.ceil(components.length / ITEMS_PER_PAGE);

//   const paginatedComponents = components.slice(
//     (currentPage - 1) * ITEMS_PER_PAGE,
//     currentPage * ITEMS_PER_PAGE,
//   );

//   // Change category and reset pagination.
//   const handleCategoryChange = (category) => {
//     if (category === activeCategory) return;

//     setActiveCategory(category);
//     setCurrentPage(1);
//   };

//   // Change Preview / Code tab.
//   const toggleCardTab = (id, tab) => {
//     setCardTabs((prev) => ({
//       ...prev,
//       [id]: tab,
//     }));
//   };

//   // Copy component code.
//   const handleCopy = async (id, code) => {
//     try {
//       await navigator.clipboard.writeText(code);

//       setCopiedId(id);

//       setTimeout(() => {
//         setCopiedId((currentId) => (currentId === id ? null : currentId));
//       }, 2000);
//     } catch (error) {
//       console.error("Failed to copy component code:", error);
//     }
//   };

//   return (
//     <>
//       <SEO
//         title="Free React UI Components - Buttons, Cards & More | SyncXel"
//         description="Explore free, customizable React UI components including buttons, cards, inputs, loaders, toggles and more. Preview, test and copy code directly from SyncXel."
//         path="/components"
//       />
      
//       <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
//         <HubHeader />

//         <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
//           <FreeComponentsTab
//             categories={freeCategories}
//             activeCategory={activeCategory}
//             setActiveCategory={handleCategoryChange}
//             filteredFreeComponents={paginatedComponents}
//             cardTabs={cardTabs}
//             toggleCardTab={toggleCardTab}
//             copiedId={copiedId}
//             handleCopy={handleCopy}
//             isLoading={isLoading}
//             loadError={loadError}
//             onRetry={() => setRetryKey((key) => key + 1)}
//           />

//           {/* Pagination */}
//           {!isLoading && !loadError && totalPages > 1 && (
//             <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
//               <button
//                 type="button"
//                 onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
//                 disabled={currentPage === 1}
//                 className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-300">
//                 Previous
//               </button>

//               {Array.from({ length: totalPages }, (_, index) => index + 1).map(
//                 (page) => (
//                   <button
//                     key={page}
//                     type="button"
//                     onClick={() => setCurrentPage(page)}
//                     aria-current={currentPage === page ? "page" : undefined}
//                     className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
//                       currentPage === page
//                         ? "bg-blue-600 text-white"
//                         : "border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 dark:border-slate-800 dark:text-slate-300"
//                     }`}>
//                     {page}
//                   </button>
//                 ),
//               )}

//               <button
//                 type="button"
//                 onClick={() =>
//                   setCurrentPage((page) => Math.min(totalPages, page + 1))
//                 }
//                 disabled={currentPage === totalPages}
//                 className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-300">
//                 Next
//               </button>
//             </div>
//           )}

//           {/* Component count */}
//           {!isLoading && !loadError && components.length > 0 && (
//             <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
//               Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
//               {Math.min(currentPage * ITEMS_PER_PAGE, components.length)} of{" "}
//               {components.length} components
//             </p>
//           )}
//         </section>
//       </main>
//     </>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { HiArrowUpRight } from "react-icons/hi2";
import SEO from "../components/common/SEO";

import HubHeader from "../components/pages/components/ComponentsHeader";
import FreeComponentsTab from "../components/pages/components/FreeComponentTab";

import { freeCategories, loadFreeComponents } from "../data/free/freeIndex";

const ITEMS_PER_PAGE = 10;

export default function ComponentsPage() {
  const [activeCategory, setActiveCategory] = useState(freeCategories[0] || "");
  const [searchQuery, setSearchQuery] = useState("");

  const [components, setComponents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [retryKey, setRetryKey] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [cardTabs, setCardTabs] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  // Load only the selected category
  useEffect(() => {
    let isActive = true;

    const fetchComponents = async () => {
      setIsLoading(true);
      setLoadError(false);
      setComponents([]);

      try {
        const data = await loadFreeComponents(activeCategory);

        if (isActive) {
          setComponents(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("Failed to load free components:", error);

        if (isActive) {
          setLoadError(true);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchComponents();

    return () => {
      isActive = false;
    };
  }, [activeCategory, retryKey]);

  // Filter loaded category components by search query
  const searchedComponents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return components;

    return components.filter(
      (item) =>
        item.title?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.category?.toLowerCase().includes(query) ||
        item.idea?.toLowerCase().includes(query),
    );
  }, [components, searchQuery]);

  // Pagination calculations
  const totalPages = Math.ceil(searchedComponents.length / ITEMS_PER_PAGE);

  const paginatedComponents = searchedComponents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  // Change category and reset pagination & search
  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;

    setActiveCategory(category);
    setSearchQuery("");
    setCurrentPage(1);
  };

  // Handle search input change
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  // Change Preview / Code tab
  const toggleCardTab = (id, tab) => {
    setCardTabs((prev) => ({
      ...prev,
      [id]: tab,
    }));
  };

  // Copy component code
  const handleCopy = async (id, code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);

      setTimeout(() => {
        setCopiedId((currentId) => (currentId === id ? null : currentId));
      }, 2000);
    } catch (error) {
      console.error("Failed to copy component code:", error);
    }
  };

  return (
    <>
      <SEO
        title="Free React UI Components — Buttons, Cards & More | Syncxel Studio"
        description="Explore free, copy-paste React UI components built with Tailwind CSS and Framer Motion. Preview interactive elements, inspect code, and ship faster."
        path="/components"
      />

      <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
        {/* Architectural 64px Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_50%,transparent_100%)]"
        />

        {/* Top Emerald Studio Aurora Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.15] blur-[130px]"
        />

        <HubHeader
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
        />

        <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-4 sm:px-8 lg:px-10">
          <FreeComponentsTab
            categories={freeCategories}
            activeCategory={activeCategory}
            setActiveCategory={handleCategoryChange}
            filteredFreeComponents={paginatedComponents}
            cardTabs={cardTabs}
            toggleCardTab={toggleCardTab}
            copiedId={copiedId}
            handleCopy={handleCopy}
            isLoading={isLoading}
            loadError={loadError}
            onRetry={() => setRetryKey((key) => key + 1)}
          />

          {/* Pagination */}
          {!isLoading && !loadError && totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                className="rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-xl px-3 font-mono text-xs font-bold transition ${
                      currentPage === page
                        ? "bg-emerald-400 text-[#050507] shadow-[0_0_20px_-5px_rgba(52,211,153,0.6)]"
                        : "border border-white/10 bg-[#0B0B0E] text-zinc-400 hover:border-emerald-500/40 hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
                className="rounded-xl border border-white/10 bg-[#0B0B0E] px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-emerald-500/40 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}

          {/* Component Count */}
          {!isLoading && !loadError && searchedComponents.length > 0 && (
            <p className="mt-5 text-center font-mono text-[11px] text-zinc-500">
              Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
              {Math.min(
                currentPage * ITEMS_PER_PAGE,
                searchedComponents.length,
              )}{" "}
              of {searchedComponents.length} components in{" "}
              <span className="text-zinc-300">{activeCategory}</span>
            </p>
          )}
        </section>

        {/* Bottom Pro UI Packs Promo Banner */}
        <section className="px-5 pb-24 pt-4 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[22px] border border-emerald-500/30 bg-gradient-to-r from-emerald-500/[0.11] via-[#0B0F0D] to-[#0B0B0E] p-6 sm:flex-row sm:items-center sm:px-8 sm:py-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />

              <div>
                <h2 className="font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                  Want more?
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  Get complete multi-section React &amp; Tailwind kits in our{" "}
                  <span className="font-semibold text-emerald-300">
                    Pro UI Packs
                  </span>
                  .
                </p>
              </div>

              <Link
                to="/ui-packs"
                className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-emerald-400 px-5 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Explore Pro Packs
                <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}