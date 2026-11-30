// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { HiShoppingBag } from "react-icons/hi";

// const getLKPrice = (priceStr) => {
//   const numericValue =
//     parseFloat(String(priceStr).replace(/[^0-9.]/g, "")) || 0;

//   const exchangeRate = 305;

//   return Math.round(numericValue * exchangeRate).toLocaleString();
// };

// const getStatusStyle = (status) => {
//   const normalizedStatus = status?.toLowerCase() || "";

//   if (normalizedStatus.includes("creating")) {
//     return "bg-amber-50 text-amber-700 border-amber-200";
//   }

//   if (normalizedStatus.includes("developing")) {
//     return "bg-blue-50 text-blue-700 border-blue-200";
//   }

//   if (normalizedStatus.includes("updating")) {
//     return "bg-violet-50 text-violet-700 border-violet-200";
//   }

//   return "bg-slate-100 text-slate-600 border-slate-200";
// };

// export default function UiPacksTab({
//   componentsData = [],
//   categories = [],
//   activeCategory = "All",
//   setActiveCategory = () => {},
// }) {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <div className="max-w-7xl mx-auto">
//       {/* Category Filter */}
//       {categories.length > 1 && (
//         <div className="flex flex-wrap items-center gap-2 mb-8 border-b border-slate-200 pb-5">
//           {categories.map((category) => (
//             <motion.button
//               key={category}
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
//               animate={{ opacity: 1, y: 0 }}
//               whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
//               onClick={() => setActiveCategory(category)}
//               className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 cursor-pointer ${
//                 activeCategory === category
//                   ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
//                   : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
//               }`}>
//               {category}
//             </motion.button>
//           ))}
//         </div>
//       )}

//       {/* Registry Label */}
//       <div className="flex items-center justify-between gap-3 mb-5">
//         <span className="font-mono text-[11px] text-slate-400">
//           // production_grade_ui_packs
//         </span>

//         <span className="text-xs text-slate-400">
//           {componentsData.length}{" "}
//           {componentsData.length === 1 ? "pack" : "packs"} available
//         </span>
//       </div>

//       {/* Empty State */}
//       {componentsData.length === 0 ? (
//         <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
//           <p className="text-slate-500 text-sm">
//             No UI Packs found in this category.
//           </p>
//         </div>
//       ) : (
//         /* UI Packs Grid */
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-4">
//           {componentsData.map((pack, index) => (
//             <motion.article
//               key={pack.id}
//               initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.15 }}
//               transition={{
//                 duration: 0.45,
//                 delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
//               }}
//               className="group bg-white/80 dark:bg-slate-400 border-2 border-slate-300/40 dark:border-slate-700 rounded-tr-3xl rounded-bl-3xl p-6 sm:p-8 flex flex-col hover:border-blue-200 hover:shadow-md hover:shadow-slate-200/50 transition-all duration-300">
//               {/* Pack Information */}
//               <div>
//                 <div className="flex flex-wrap justify-between items-center gap-3">
//                   <span className="text-[10px] font-semibold px-3 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200">
//                     {pack.category}
//                   </span>

//                   {pack.sales && (
//                     <span className="text-[10px] font-semibold text-blue-600">
//                       {pack.sales}
//                     </span>
//                   )}
//                 </div>

//                 <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-4">
//                   {pack.title}
//                 </h3>

//                 <p className="text-sm text-slate-700 leading-tight px-2 mt-3">
//                   {pack.description}
//                 </p>

//                 {pack.status && (
//                   <span
//                     className={`inline-flex items-center mt-5 px-3 py-1 rounded-full border text-[10px] font-semibold ${getStatusStyle(
//                       pack.status,
//                     )}`}>
//                     {pack.status}
//                   </span>
//                 )}
//               </div>

//               {/* Price and Actions */}
//               <div className="mt-7 pt-5 border-t border-slate-200">
//                 <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
//                   {/* Price */}
//                   <div>
//                     <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
//                       Pack Price
//                     </p>

//                     <div className="flex flex-wrap items-baseline gap-2">
//                       <span className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
//                         {pack.price}
//                       </span>

//                       <span className="text-sm font-medium text-slate-400">
//                         ≈ Rs. {getLKPrice(pack.price)}
//                       </span>
//                     </div>
//                   </div>

//                   {/* Actions */}
//                   <div className="flex items-center gap-2">
//                     {pack.demoUrl && (
//                       <a
//                         href={pack.demoUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex-1 sm:flex-none text-center px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-all duration-200">
//                         Live Preview
//                       </a>
//                     )}

//                     {pack.checkoutUrl && (
//                       <a
//                         href={pack.checkoutUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl transition-all duration-200">
//                         <HiShoppingBag className="w-4 h-4" />
//                         Buy Pack
//                       </a>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  HiOutlineShoppingBag,
  HiOutlineArrowUpRight,
  HiOutlineSparkles,
  HiOutlineCube,
} from "react-icons/hi2";

const getLKPrice = (priceStr) => {
  const numericValue =
    parseFloat(String(priceStr).replace(/[^0-9.]/g, "")) || 0;
  const exchangeRate = 305;
  return Math.round(numericValue * exchangeRate).toLocaleString();
};

const getStatusStyle = (status) => {
  const normalizedStatus = status?.toLowerCase() || "";

  if (normalizedStatus.includes("creating")) {
    return "border-amber-500/30 bg-amber-500/10 text-amber-300";
  }

  if (normalizedStatus.includes("developing")) {
    return "border-sky-500/30 bg-sky-500/10 text-sky-300";
  }

  if (normalizedStatus.includes("updating")) {
    return "border-violet-500/30 bg-violet-500/10 text-violet-300";
  }

  return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
};

function PackPreviewVisual({ pack, index }) {
  if (pack.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070709]">
        <img
          src={pack.image}
          alt={pack.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0E]/60 via-transparent to-transparent" />
      </div>
    );
  }

  // Fallback dark studio UI thumbnail when pack.image is not provided
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070709] p-3.5">
      {/* Subtle Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"
      />
      {/* Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-emerald-500/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Mini Browser Dots */}
      <div className="relative flex items-center justify-between border-b border-white/[0.06] pb-2">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
          {pack.category || "UI KIT"}
        </span>
      </div>

      {/* Bento Mini Wireframe */}
      <div className="relative mt-2.5 grid h-[calc(100%-28px)] grid-cols-12 gap-2">
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.12] to-[#0B0B0E] p-2.5">
          <span className="w-fit rounded bg-emerald-400/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-emerald-300">
            REACT + TAILWIND
          </span>
          <div>
            <div className="h-1.5 w-3/4 rounded-full bg-white/75" />
            <div className="mt-1.5 h-1 w-1/2 rounded-full bg-zinc-500" />
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-2">
          <div className="flex-1 rounded-lg border border-white/[0.07] bg-[#0D0D12] p-2">
            <div className="flex h-full items-end gap-1">
              {[45, 70, 55, 90, 100].map((bar, i) => (
                <span
                  key={i}
                  style={{ height: `${bar}%` }}
                  className={`flex-1 rounded-t-[2px] ${
                    i >= 3 ? "bg-emerald-400/80" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#0D0D12] px-2.5 py-1.5">
            <span className="font-mono text-[8px] text-zinc-400">
              0{index + 1}
            </span>
            <span className="h-2 w-5 rounded-full bg-emerald-400/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UiPacksTab({
  componentsData = [],
  categories = [],
  activeCategory = "All",
  setActiveCategory = () => {},
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-6xl">
      {/* Category Filter Pills */}
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-emerald-400 bg-emerald-400 text-[#050507] shadow-[0_0_24px_-6px_rgba(52,211,153,0.6)]"
                      : "border-white/[0.08] bg-[#0B0B0E] text-[#A1A1AA] hover:border-emerald-500/35 hover:text-[#FAFAFA]"
                  }`}
                >
                  {category}
                </motion.button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-zinc-500">
            {componentsData.length}{" "}
            {componentsData.length === 1 ? "pack" : "packs"} available
          </span>
        </div>
      )}

      {/* Registry Header (shown if categories <= 1) */}
      {categories.length <= 1 && (
        <div className="mb-6 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] text-emerald-400/80">
            // production_grade_ui_packs
          </span>

          <span className="font-mono text-xs text-zinc-500">
            {componentsData.length}{" "}
            {componentsData.length === 1 ? "pack" : "packs"} available
          </span>
        </div>
      )}

      {/* Empty State */}
      {componentsData.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] py-16 text-center">
          <HiOutlineCube className="mx-auto h-8 w-8 text-zinc-600" />
          <p className="mt-3 text-sm font-medium text-zinc-400">
            No UI Packs found in this category.
          </p>
        </div>
      ) : (
        /* 2-Column Editorial Product Grid */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {componentsData.map((pack, index) => (
            <motion.article
              key={pack.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
              }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:p-6"
            >
              {/* Subtle Top 1px Specular Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                {/* Visual Preview Thumbnail */}
                <PackPreviewVisual pack={pack} index={index} />

                {/* Meta Badges Row */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium text-zinc-300">
                      {pack.category}
                    </span>

                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-emerald-300">
                      PRO
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {pack.sales && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400">
                        <HiOutlineSparkles className="h-3.5 w-3.5" />
                        {pack.sales}
                      </span>
                    )}

                    {pack.status && (
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${getStatusStyle(
                          pack.status
                        )}`}
                      >
                        {pack.status}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                  {pack.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                  {pack.description}
                </p>
              </div>

              {/* Price & Actions Footer */}
              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  {/* USD + LKR Price */}
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Commercial License
                    </p>

                    <div className="mt-1 flex flex-wrap items-baseline gap-2">
                      <span className="font-heading text-3xl font-bold tracking-tight text-[#FAFAFA]">
                        {pack.price}
                      </span>

                      <span className="font-mono text-xs font-medium text-zinc-500">
                        ≈ Rs. {getLKPrice(pack.price)}
                      </span>
                    </div>
                  </div>

                  {/* Live Preview & Buy Pack Buttons */}
                  <div className="flex items-center gap-2.5">
                    {pack.demoUrl && (
                      <a
                        href={pack.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#070709] px-4 text-xs font-semibold text-zinc-200 transition-all duration-200 hover:border-emerald-500/40 hover:text-emerald-300 sm:flex-none"
                      >
                        Live Preview
                        <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {pack.checkoutUrl && (
                      <a
                        href={pack.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300 sm:flex-none"
                      >
                        <HiOutlineShoppingBag className="h-4 w-4" />
                        Buy Pack
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}