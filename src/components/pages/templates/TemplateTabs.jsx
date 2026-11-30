// import React from "react";
// import { Link } from "react-router-dom";
// import { motion, useReducedMotion } from "framer-motion";

// import {
//   HiBookOpen,
//   HiExternalLink,
//   HiShoppingCart,
//   HiChatAlt2,
// } from "react-icons/hi";

// const getLKPrice = (priceStr) => {
//   const numericValue =
//     parseFloat(String(priceStr).replace(/[^0-9.]/g, "")) || 0;

//   const exchangeRate = 305;

//   return Math.round(numericValue * exchangeRate).toLocaleString();
// };

// export default function TemplateComponentsTab({
//   categories = [],
//   activeCategory = "All",
//   setActiveCategory = () => {},
//   componentsData = [],
// }) {
//   const shouldReduceMotion = useReducedMotion();

//   return (
//     <div className="max-w-7xl mx-auto space-y-8">
//       {/* Category Filter */}
//       {categories.length > 1 && (
//         <div className="flex flex-wrap gap-2 justify-start border-b border-slate-200/30 pb-5">
//           {categories.map((category) => (
//             <motion.button
//               key={category}
//               initial={shouldReduceMotion ? false : { scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
//               onClick={() => setActiveCategory(category)}
//               className={`px-5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
//                 activeCategory === category
//                   ? "bg-blue-600 text-white shadow-md border-slate-600 shadow-blue-600/20"
//                   : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
//               }`}>
//               {category}
//             </motion.button>
//           ))}
//         </div>
//       )}

//       {/* Registry Label */}
//       <div className="flex items-center justify-between gap-3">
//         <span className="text-[11px] font-bold tracking-[0.18em] text-blue-300 uppercase">
//           enterprise full stack templates
//         </span>

//         <span className="text-xs text-slate-400">
//           {componentsData.length}{" "}
//           {componentsData.length === 1 ? "template" : "templates"} available
//         </span>
//       </div>

//       {/* Templates List */}
//       {componentsData.length === 0 ? (
//         <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-3xl">
//           <p className="text-slate-500 text-sm">
//             More Templates Coming Soon...
//           </p>
//         </div>
//       ) : (
//         <div className="space-y-6">
//           {componentsData.map((item, index) => {
//             const itemTelegramLink = `https://t.me/lakshan_dev?text=${encodeURIComponent(
//               `Hi, I want to customize the "${item.title}" for my project. Let's discuss!`,
//             )}`;

//             return (
//               <motion.article
//                 key={item.id}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.1 }}
//                 transition={{
//                   duration: 0.45,
//                   delay: shouldReduceMotion ? 0 : index * 0.08,
//                 }}
//                 className="group bg-white/70 dark:bg-slate-400 border-2 border-slate-300/40 dark:border-slate-700 rounded-tr-3xl rounded-bl-3xl flex flex-col hover:border-blue-200 hover:shadow-md hover:shadow-slate-200/50 transition-all duration-300">
//                 <div className="grid grid-cols-1 lg:grid-cols-2">
//                   {/* Template Image Preview */}
//                   <div className="relative min-h-64 lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 flex items-center justify-center p-6 sm:p-8 rounded-bl-3xl">
//                     {item.previewImg ? (
//                       <motion.img
//                         initial={shouldReduceMotion ? false : { opacity: 0 }}
//                         whileInView={{ opacity: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ duration: 0.6 }}
//                         src={item.previewImg}
//                         alt={`${item.title} preview`}
//                         loading="lazy"
//                         className="w-full h-full max-h-[520px] object-contain rounded-xl shadow-sm"
//                       />
//                     ) : (
//                       <div className="text-xs text-slate-400 font-mono">
//                         // no_preview_available
//                       </div>
//                     )}

//                     {/* Floating Badges */}
//                     <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
//                       <span className="text-xs font-semibold text-white bg-slate-900 px-4 py-2 rounded-full shadow-sm">
//                         Pro <span className="mx-1.5">•</span>
//                         <span className="text-sm">{item.price}</span>
//                       </span>

//                       {item.sales && (
//                         <span className="text-xs font-semibold text-slate-700 bg-white/95 backdrop-blur-md border border-slate-200 px-4 py-2 rounded-full shadow-sm">
//                           {item.sales}
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {/* Template Details */}
//                   <div className="p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
//                     <div>
//                       {/* Category */}
//                       <div className="flex items-center justify-between mb-3">
//                         <span className="text-[10px] px-4 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
//                           {item.category}
//                         </span>
//                       </div>

//                       {/* Title */}
//                       <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
//                         {item.title}
//                       </h3>

//                       {/* Description */}
//                       <p className="text-sm text-slate-700 leading-tight px-2 my-3">
//                         {item.description}
//                       </p>

//                       {/* Features */}
//                       <div className="space-y-1 px-3 mb-5">
//                         <div className="flex items-start gap-3 text-xs text-slate-600">
//                           <span className="w-1.5 h-1.5 mt-1 rounded-full bg-slate-900 shrink-0" />
//                           <span>
//                             Production-ready responsive layout & clean code
//                           </span>
//                         </div>

//                         <div className="flex items-start gap-3 text-xs text-slate-600">
//                           <span className="w-1.5 h-1.5 mt-1 rounded-full bg-slate-900 shrink-0" />
//                           <span>Tailwind CSS & Framer Motion integrated</span>
//                         </div>

//                         <div className="flex items-start gap-3 text-xs text-slate-600">
//                           <span className="w-1.5 h-1.5 mt-1 rounded-full bg-slate-900 shrink-0" />
//                           <span>
//                             Instant delivery via Lemon Squeezy with setup guide
//                           </span>
//                         </div>
//                       </div>

//                       {/* Documentation Note */}
//                       <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl mb-6">
//                         <div className="flex items-start gap-3 text-xs text-slate-700">
//                           <HiBookOpen className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />

//                           <div>
//                             <strong className="text-slate-800 block mb-1 font-mono">
//                               documentation_included:
//                             </strong>

//                             <span className="text-slate-600 leading-relaxed">
//                               Complete setup guides for Firebase, Vercel &
//                               GitHub. Visit{" "}
//                               <Link
//                                 to="/docs"
//                                 className="text-slate-900 underline font-bold">
//                                 SyncXel Docs
//                               </Link>
//                               .
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Price & Actions */}
//                     <div className="space-y-3 pt-5 border-t border-slate-200">
//                       {/* Price */}
//                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
//                         <span className="text-xs text-slate-500">
//                           Estimated Local Rate
//                         </span>

//                         <div className="flex items-baseline gap-2">
//                           <span className="text-2xl sm:text-3xl font-bold text-slate-900">
//                             {item.price}
//                           </span>

//                           <span className="text-sm sm:text-base font-medium text-slate-500">
//                             / Rs. {getLKPrice(item.price)}
//                           </span>
//                         </div>
//                       </div>

//                       {/* Demo & Purchase */}
//                       <div className="flex flex-col sm:flex-row items-stretch gap-3">
//                         {item.demoUrl && (
//                           <motion.a
//                             whileTap={
//                               shouldReduceMotion ? undefined : { scale: 0.97 }
//                             }
//                             href={item.demoUrl}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border border-slate-200">
//                             <HiExternalLink className="w-4 h-4" />
//                             <span>Live Demo</span>
//                           </motion.a>
//                         )}

//                         {item.checkoutUrl && (
//                           <motion.a
//                             whileTap={
//                               shouldReduceMotion ? undefined : { scale: 0.97 }
//                             }
//                             href={item.checkoutUrl}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="flex-1 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm">
//                             <HiShoppingCart className="w-4 h-4" />
//                             <span>Get Template</span>
//                             <span className="text-base ml-1">{item.price}</span>
//                           </motion.a>
//                         )}
//                       </div>

//                       {/* Telegram Customization */}
//                       <motion.a
//                         whileTap={
//                           shouldReduceMotion ? undefined : { scale: 0.98 }
//                         }
//                         href={item.itemTelegramLink || itemTelegramLink}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="w-full py-3 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-900 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all">
//                         <HiChatAlt2 className="w-5 h-5 text-slate-900" />
//                         <span>Customize "{item.title}" on Telegram</span>
//                       </motion.a>
//                     </div>
//                   </div>
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  HiOutlineBookOpen,
  HiOutlineArrowUpRight,
  HiOutlineShoppingBag,
  HiOutlineCheckCircle,
  HiOutlineSparkles,
  HiOutlineWindow,
} from "react-icons/hi2";
import { FaTelegramPlane } from "react-icons/fa";

const getLKPrice = (priceStr) => {
  const numericValue =
    parseFloat(String(priceStr).replace(/[^0-9.]/g, "")) || 0;
  const exchangeRate = 305;
  return Math.round(numericValue * exchangeRate).toLocaleString();
};

const defaultStack = ["React", "Tailwind CSS", "Framer Motion", "Vite"];

function TemplatePreviewFrame({ item, index }) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#070709]">
      {item.previewImg ? (
        <motion.img
          initial={{ opacity: 0.85 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          src={item.previewImg}
          alt={`${item.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        /* Clean Dark Wireframe Fallback if previewImg is empty */
        <div className="relative flex h-full w-full flex-col justify-between p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:22px_22px]"
          />
          <div className="relative flex items-center gap-1.5 border-b border-white/[0.06] pb-2">
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div className="relative my-auto grid grid-cols-12 gap-2.5 pt-2">
            <div className="col-span-7 rounded-lg border border-emerald-500/25 bg-emerald-500/10 p-3">
              <div className="h-2 w-20 rounded-full bg-emerald-300/80" />
              <div className="mt-2 h-1.5 w-28 rounded-full bg-white/30" />
              <div className="mt-4 h-5 w-16 rounded-md bg-emerald-400/90" />
            </div>
            <div className="col-span-5 rounded-lg border border-white/[0.08] bg-[#0D0D12] p-3">
              <div className="h-full rounded border border-white/[0.05] bg-white/[0.02]" />
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0B0E]/80 to-transparent" />

      {/* Top Floating Badges */}
      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full border border-emerald-500/35 bg-[#050507]/85 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-emerald-300 backdrop-blur-md">
          PRO • {item.price}
        </span>

        {item.sales && (
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#050507]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-zinc-300 backdrop-blur-md">
            <HiOutlineSparkles className="h-3 w-3 text-emerald-400" />
            {item.sales}
          </span>
        )}
      </div>

      <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-zinc-500">
        0{index + 1}
      </span>
    </div>
  );
}

export default function TemplateComponentsTab({
  categories = [],
  activeCategory = "All",
  setActiveCategory = () => {},
  componentsData = [],
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Category Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        {categories.length > 1 ? (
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
                  }`}>
                  {category}
                </motion.button>
              );
            })}
          </div>
        ) : (
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400">
            // Full-Stack &amp; Frontend Templates
          </span>
        )}

        <span className="font-mono text-xs text-zinc-500">
          {componentsData.length}{" "}
          {componentsData.length === 1 ? "template" : "templates"} available
        </span>
      </div>

      {/* Empty State */}
      {componentsData.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0E] py-16 text-center">
          <HiOutlineWindow className="mx-auto h-8 w-8 text-zinc-600" />
          <p className="mt-3 text-sm font-medium text-zinc-400">
            No matching templates found. Try another filter or check back soon.
          </p>
        </div>
      ) : (
        /* 2-Column Showcase Grid */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {componentsData.map((item, index) => {
            const itemTelegramLink = `https://t.me/lakshan_dev?text=${encodeURIComponent(
              `Hi, I want to customize the "${item.title}" template for my project. Let's discuss!`,
            )}`;

            const stackList =
              Array.isArray(item.techStack) && item.techStack.length > 0
                ? item.techStack
                : defaultStack;

            return (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : (index % 2) * 0.08,
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:p-6">
                {/* Top 1px Specular Highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div>
                  {/* Card Top Header */}
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                      {item.category}
                    </span>

                    <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                      Instant Delivery
                    </span>
                  </div>

                  {/* Preview Image Frame */}
                  <TemplatePreviewFrame item={item} index={index} />

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {stackList.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-[#070709] px-2.5 py-1 font-mono text-[10px] text-zinc-400">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Title & Price Row */}
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-heading text-xl font-bold tracking-tight text-[#FAFAFA] sm:text-2xl">
                      {item.title}
                    </h3>

                    <div className="shrink-0 text-right">
                      <span className="font-heading text-xl font-bold text-emerald-400">
                        {item.price}
                      </span>
                      <span className="ml-1.5 font-mono text-[11px] text-zinc-500">
                        / Rs. {getLKPrice(item.price)}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                    {item.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    <div className="flex items-start gap-2 text-xs text-zinc-300">
                      <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>
                        Production-ready responsive layout &amp; clean source
                        code
                      </span>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-zinc-300">
                      <HiOutlineCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>
                        Tailwind CSS &amp; Framer Motion animations pre-wired
                      </span>
                    </div>
                  </div>

                  {/* Syncxel Docs Note */}
                  <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-3.5">
                    <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <HiOutlineBookOpen className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <p className="leading-relaxed">
                        Includes setup guides for Firebase, Vercel &amp; GitHub
                        in{" "}
                        <Link
                          to="/docs"
                          className="font-semibold text-emerald-400 underline decoration-emerald-400/40 underline-offset-2 hover:text-emerald-300">
                          Syncxel Docs
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    {item.demoUrl && (
                      <motion.a
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.97 }
                        }
                        href={item.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#070709] px-4 text-xs font-semibold text-zinc-200 transition-all hover:border-emerald-500/40 hover:text-emerald-300">
                        <span>Live Demo</span>
                        <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                      </motion.a>
                    )}

                    {item.checkoutUrl && (
                      <motion.a
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.97 }
                        }
                        href={item.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.45)] transition-all hover:-translate-y-0.5 hover:bg-emerald-300">
                        <HiOutlineShoppingBag className="h-4 w-4" />
                        <span>Get Template</span>
                      </motion.a>
                    )}
                  </div>

                  {/* Telegram Customization Button */}
                  <motion.a
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    href={item.itemTelegramLink || itemTelegramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 text-[11px] font-medium text-zinc-400 transition-colors hover:border-emerald-500/30 hover:bg-white/[0.04] hover:text-emerald-300">
                    <FaTelegramPlane className="h-3.5 w-3.5 text-emerald-400" />
                    <span>
                      Customize &ldquo;{item.title}&rdquo; on Telegram
                    </span>
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
