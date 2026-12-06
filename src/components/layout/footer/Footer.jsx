// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowRight,
//   HiArrowUpRight,
//   HiArrowUp,
//   HiEnvelope,
//   HiMapPin,
// } from "react-icons/hi2";
// import {
//   FaGithub,
//   FaWhatsapp,
//   FaReact,
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaFigma,
// } from "react-icons/fa";
// import {
//   SiTailwindcss,
//   SiTypescript,
//   SiNextdotjs,
//   SiFramer,
//   SiVite,
//   SiVercel,
// } from "react-icons/si";

// const platformLinks = [
//   { label: "Free Components", href: "/components" },
//   { label: "UI Packs", href: "/#components-prev" },
//   { label: "Full Templates", href: "/#components-prev" },
//   { label: "Documentation", href: "/docs" },
// ];

// const serviceLinks = [
//   { label: "Business Websites", href: "/#services" },
//   { label: "Landing Pages", href: "/#services" },
//   { label: "Portfolio Websites", href: "/#services" },
//   { label: "Custom Development", href: "/#contact-section" },
// ];

// const exploreLinks = [
//   { label: "About SyncXel", href: "/#team" },
//   { label: "Our Projects", href: "/#team" },
//   { label: "How We Work", href: "/#how-it-works" },
//   { label: "Frequently Asked Questions", href: "/#faq" },
// ];

// const technologies = [
//   {
//     name: "React",
//     category: "UI Library",
//     icon: FaReact,
//     url: "https://react.dev/",
//   },
//   {
//     name: "Next.js",
//     category: "Framework",
//     icon: SiNextdotjs,
//     url: "https://nextjs.org/",
//   },
//   {
//     name: "JavaScript",
//     category: "Programming",
//     icon: FaJs,
//     url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
//   },
//   {
//     name: "TypeScript",
//     category: "Programming",
//     icon: SiTypescript,
//     url: "https://www.typescriptlang.org/",
//   },
//   {
//     name: "Tailwind CSS",
//     category: "Styling",
//     icon: SiTailwindcss,
//     url: "https://tailwindcss.com/",
//   },
//   {
//     name: "HTML5",
//     category: "Markup",
//     icon: FaHtml5,
//     url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
//   },
//   {
//     name: "CSS3",
//     category: "Styling",
//     icon: FaCss3Alt,
//     url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
//   },
//   {
//     name: "Motion",
//     category: "Animation",
//     icon: SiFramer,
//     url: "https://motion.dev/",
//   },
//   {
//     name: "Vite",
//     category: "Build Tool",
//     icon: SiVite,
//     url: "https://vite.dev/",
//   },
//   {
//     name: "Figma",
//     category: "Design",
//     icon: FaFigma,
//     url: "https://www.figma.com/",
//   },
//   {
//     name: "GitHub",
//     category: "Version Control",
//     icon: FaGithub,
//     url: "https://github.com/",
//   },
//   {
//     name: "Vercel",
//     category: "Deployment",
//     icon: SiVercel,
//     url: "https://vercel.com/",
//   },
// ];

// const socialLinks = [
//   {
//     label: "GitHub",
//     href: "https://github.com/lakshan-beast/SyncXel",
//     icon: FaGithub,
//   },
//   {
//     label: "WhatsApp",
//     href: "https://wa.me/94707046840",
//     icon: FaWhatsapp,
//   },
//   {
//     label: "Email",
//     href: "mailto:syncxelofficial@gmail.com",
//     icon: HiEnvelope,
//   },
// ];

// function FooterLink({ href, children }) {
//   const className =
//     "group inline-flex w-fit items-center gap-1.5 text-[13px] text-slate-500 transition-colors duration-200 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white";

//   if (href.startsWith("http") || href.startsWith("mailto:")) {
//     return (
//       <a
//         href={href}
//         className={className}
//         target={href.startsWith("http") ? "_blank" : undefined}
//         rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
//         {children}
//         {href.startsWith("http") && (
//           <HiArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
//         )}
//       </a>
//     );
//   }

//   if (href.startsWith("/#")) {
//     return (
//       <a href={href} className={className}>
//         {children}
//       </a>
//     );
//   }

//   return (
//     <Link to={href} className={className}>
//       {children}
//     </Link>
//   );
// }

// function FooterColumn({ title, links }) {
//   return (
//     <div>
//       <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white">
//         {title}
//       </h3>

//       <ul className="flex flex-col gap-1.2 pl-1">
//         {links.map((link) => (
//           <li key={link.label}>
//             <FooterLink href={link.href}>{link.label}</FooterLink>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// function TechnologyCard({ technology }) {
//   const Icon = technology.icon;

//   return (
//     <a
//       href={technology.url}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="group flex items-center gap-3 rounded-xl border-l-2 border-l-slate-200/80 bg-white/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-slate-200 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:bg-white/5"
//       aria-label={`Visit official ${technology.name} website`}>
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-slate-600 group-hover:text-white dark:bg-white/[0.07] dark:text-slate-300 dark:group-hover:bg-white dark:group-hover:text-black">
//         <Icon aria-hidden="true" focusable="false" className="h-4.75 w-4.75" />
//       </div>

//       <div className="min-w-0 flex-1">
//         <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
//           {technology.name}
//         </p>
//         <p className="-mt-1 text-[10px] text-slate-400">
//           {technology.category}
//         </p>
//       </div>

//       <HiArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
//     </a>
//   );
// }

// export default function Footer() {
//   const shouldReduceMotion = useReducedMotion();

//   const reveal = shouldReduceMotion
//     ? {}
//     : {
//         initial: { opacity: 0, y: 18 },
//         whileInView: { opacity: 1, y: 0 },
//         viewport: { once: true, amount: 0.15 },
//         transition: { duration: 0.55, ease: "easeOut" },
//       };

//   return (
//     <footer
//       id="footer"
//       className="relative overflow-hidden border-t-2 border-slate-200/60 rounded-2xl bg-[#f1f1f1] text-slate-900 transition-colors duration-500 dark:border-white/10 dark:bg-slate-950/90 dark:text-white">
//       {/* Background atmosphere */}
//       {/* <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -right-60 top-0 h-[450px] w-[450px] rounded-full bg-slate-300/10 blur-[100px] dark:bg-white/[0.15]" />
//         <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-200/20 blur-[130px] dark:bg-blue-500/[0.25]" />
//       </div> */}

//       <div className="relative mx-auto max-w-full px-5 sm:px-8 lg:px-10">
//         {/* CTA Section */}
//         <motion.div
//           {...reveal}
//           className="relative overflow-hidden border-b border-slate-200/80 py-16 sm:py-18 dark:border-white/20 max-w-5xl mx-auto">
//           <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-2 border-slate-300/50 dark:border-white/5" />
//           <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border-3 border-slate-300/50 dark:border-white/5" />

//           <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//             <div className="max-w-3xl">
//               <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400/70">
//                 // let's build something meaningful
//               </p>

//               <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] sm:text-5xl lg:text-6xl">
//                 Have an idea?
//                 <span className="mt-1 block bg-gradient-to-r from-slate-500 via-slate-950 to-slate-500 bg-clip-text text-transparent dark:from-slate-600 dark:via-white dark:to-slate-900">
//                   Let's make it real.
//                 </span>
//               </h2>

//               <p className="mt-5 max-w-xl text-sm leading-tight text-slate-500 dark:text-slate-400">
//                 From developer resources to custom digital experiences, let's
//                 turn your next idea into something worth building.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0">
//               <a
//                 href="/#contact-section"
//                 className="group inline-flex items-center justify-center gap-3 rounded-xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-300">
//                 Start a Project
//                 <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </a>

//               <Link
//                 to="/components"
//                 className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white/60 px-6 py-4 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/20 dark:hover:bg-white/5">
//                 Explore Resources
//                 <HiArrowRight className="h-4 w-4" />
//               </Link>
//             </div>
//           </div>
//         </motion.div>

//         {/* Main Footer Navigation */}
//         <motion.div
//           {...reveal}
//           className="grid gap-14 py-16 lg:grid-cols-[1.25fr_2fr] max-w-7xl mx-auto">
//           {/* Brand */}
//           <div className="">
//             <Link to="/" className="inline-flex items-center gap-3">
//               <img
//                 src="/logo.webp"
//                 alt="SyncXel"
//                 className="h-11 w-12 rounded-full p-0.5  object-cover border border-slate-600"
//               />

//               <div>
//                 <span className="block text-2xl font-bold tracking-tight">
//                   SyncXel
//                 </span>
//                 <span className="mt-0 block font-mono text-[9px] tracking-[0.2em] text-slate-400">
//                   DIGITAL EXPERIENCES
//                 </span>
//               </div>
//             </Link>

//             <p className="mt-6 max-w-xs text-sm leading-tight text-slate-500 dark:text-slate-400">
//               Building thoughtful digital experiences, useful developer
//               resources, and modern web solutions.
//             </p>

//             <div className="mt-6 flex flex-wrap gap-2">
//               {socialLinks.map((social) => {
//                 const Icon = social.icon;

//                 return (
//                   <a
//                     key={social.label}
//                     href={social.href}
//                     target={
//                       social.href.startsWith("http") ? "_blank" : undefined
//                     }
//                     rel={
//                       social.href.startsWith("http")
//                         ? "noopener noreferrer"
//                         : undefined
//                     }
//                     aria-label={social.label}
//                     className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-2.5 text-[11px] font-medium text-slate-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white">
//                     <Icon  aria-hidden="true" focusable="false" className="h-3.5 w-3.5" />
//                     {social.label}
//                   </a>
//                 );
//               })}
//             </div>

//             <div className="mt-8 flex items-center gap-2 text-xs text-slate-400">
//               <HiMapPin className="h-4 w-4" />
//               Sri Lanka
//             </div>
//           </div>

//           {/* Navigation Columns */}
//           <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
//             <FooterColumn title="Platform" links={platformLinks} />
//             <FooterColumn title="Services" links={serviceLinks} />
//             <FooterColumn title="Explore" links={exploreLinks} />
//           </div>
//         </motion.div>

//         {/* Technology Resources */}
//         <motion.div
//           {...reveal}
//           className="border-y border-slate-200/80 py-12 dark:border-white/20 max-w-7xl mx-auto
//           ">
//           <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400/70">
//                 // technology_stack_and_resources
//               </p>

//               <h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
//                 Tech Stack & Resources
//               </h2>

//               <p className="mt-2 text-xs leading-6 text-slate-500 dark:text-slate-400">
//                 Technologies and tools behind modern digital experiences.
//               </p>
//             </div>

//             <span className="text-[10px] text-slate-400">
//               External links · Official websites
//             </span>
//           </div>

//           <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
//             {technologies.map((technology) => (
//               <TechnologyCard key={technology.name} technology={technology} />
//             ))}
//           </div>
//         </motion.div>

//         {/* Bottom Bar */}
//         <div className="flex flex-col gap-3 border-t border-slate-200/90 py-8 dark:border-white/20 sm:flex-row items-center sm:items-center sm:justify-between max-w-7xl mx-auto">
//           <p className="text-[11px] text-slate-400 text-center sm:text-left">
//             Copyright © {new Date().getFullYear()}{" "}
//             <span className="text-slate-500 dark:text-white/80">
//               {" "}
//               SyncXel Web Solutions
//             </span>
//             . All rights reserved.
//           </p>

//           <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
//             <Link
//               to="/legal"
//               className="text-[11px] text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">
//               Privacy & Terms
//             </Link>

//             <a
//               href="mailto:syncxelofficial@gmail.com"
//               className="text-[11px] text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white">
//               Contact Us
//             </a>
//           </div>

//           <button
//             type="button"
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             className="group inline-flex items-center gap-2 text-[11px] font-medium text-slate-500 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white">
//             Back to top
//             <HiArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1" />
//           </button>
//         </div>

//         {/* Brand Statement */}
//         <div className="relative overflow-hidden py-4 sm:py-5 pt-6 mb-12 sm:mb-0">
//           <p className="pointer-events-none select-none text-center text-[clamp(4rem,13vw,24rem)] font-bold leading-none tracking-[-0.01em] text-slate-200/80 dark:text-white/5 text-shadow-lg dark:shadow-none bg-gradient-to-b from-slate-50 via-slate-500 to-slate-50 bg-clip-text dark:from-slate-950 dark:via-white/50 dark:to-slate-950">
//             SYNCXEL .
//           </p>

//           <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.28em] text-slate-400">
//             Built with creativity. Powered by technology.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowRight,
//   HiArrowUpRight,
//   HiArrowUp,
//   HiEnvelope,
//   HiMapPin,
// } from "react-icons/hi2";
// import {
//   FaGithub,
//   FaWhatsapp,
//   FaReact,
//   FaHtml5,
//   FaCss3Alt,
//   FaJs,
//   FaFigma,
// } from "react-icons/fa";
// import {
//   SiTailwindcss,
//   SiTypescript,
//   SiNextdotjs,
//   SiFramer,
//   SiVite,
//   SiVercel,
// } from "react-icons/si";

// const platformLinks = [
//   { label: "Free Components", href: "/components" },
//   { label: "UI Packs", href: "/#components-prev" },
//   { label: "Full Templates", href: "/#components-prev" },
//   { label: "Documentation", href: "/docs" },
// ];

// const serviceLinks = [
//   { label: "Business Websites", href: "/#services" },
//   { label: "Landing Pages", href: "/#services" },
//   { label: "Portfolio Websites", href: "/#services" },
//   { label: "Custom Development", href: "/#contact-section" },
// ];

// const exploreLinks = [
//   { label: "About SyncXel", href: "/#team" },
//   { label: "Our Projects", href: "/#team" },
//   { label: "How We Work", href: "/#workflow" },
//   { label: "Frequently Asked Questions", href: "/#faq" },
// ];

// const technologies = [
//   {
//     name: "React",
//     category: "UI Library",
//     icon: FaReact,
//     url: "https://react.dev/",
//   },
//   {
//     name: "Next.js",
//     category: "Framework",
//     icon: SiNextdotjs,
//     url: "https://nextjs.org/",
//   },
//   {
//     name: "JavaScript",
//     category: "Programming",
//     icon: FaJs,
//     url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
//   },
//   {
//     name: "TypeScript",
//     category: "Programming",
//     icon: SiTypescript,
//     url: "https://www.typescriptlang.org/",
//   },
//   {
//     name: "Tailwind CSS",
//     category: "Styling",
//     icon: SiTailwindcss,
//     url: "https://tailwindcss.com/",
//   },
//   {
//     name: "HTML5",
//     category: "Markup",
//     icon: FaHtml5,
//     url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
//   },
//   {
//     name: "CSS3",
//     category: "Styling",
//     icon: FaCss3Alt,
//     url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
//   },
//   {
//     name: "Motion",
//     category: "Animation",
//     icon: SiFramer,
//     url: "https://motion.dev/",
//   },
//   {
//     name: "Vite",
//     category: "Build Tool",
//     icon: SiVite,
//     url: "https://vite.dev/",
//   },
//   {
//     name: "Figma",
//     category: "Design",
//     icon: FaFigma,
//     url: "https://www.figma.com/",
//   },
//   {
//     name: "GitHub",
//     category: "Version Control",
//     icon: FaGithub,
//     url: "https://github.com/",
//   },
//   {
//     name: "Vercel",
//     category: "Deployment",
//     icon: SiVercel,
//     url: "https://vercel.com/",
//   },
// ];

// const socialLinks = [
//   {
//     label: "GitHub",
//     href: "https://github.com/lakshan-beast/SyncXel",
//     icon: FaGithub,
//   },
//   {
//     label: "WhatsApp",
//     href: "https://wa.me/94707046840",
//     icon: FaWhatsapp,
//   },
//   {
//     label: "Email",
//     href: "mailto:syncxelofficial@gmail.com",
//     icon: HiEnvelope,
//   },
// ];

// function FooterLink({ href, children }) {
//   const className =
//     "group inline-flex w-fit items-center gap-1.5 text-[13px] text-slate-400 transition-colors duration-200 hover:text-emerald-400";

//   if (href.startsWith("http") || href.startsWith("mailto:")) {
//     return (
//       <a
//         href={href}
//         className={className}
//         target={href.startsWith("http") ? "_blank" : undefined}
//         rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
//         {children}
//         {href.startsWith("http") && (
//           <HiArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
//         )}
//       </a>
//     );
//   }

//   if (href.startsWith("/#")) {
//     return (
//       <a href={href} className={className}>
//         {children}
//       </a>
//     );
//   }

//   return (
//     <Link to={href} className={className}>
//       {children}
//     </Link>
//   );
// }

// function FooterColumn({ title, links }) {
//   return (
//     <div>
//       <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
//         {title}
//       </h3>

//       <ul className="flex flex-col gap-2 pl-1">
//         {links.map((link) => (
//           <li key={link.label}>
//             <FooterLink href={link.href}>{link.label}</FooterLink>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// function TechnologyCard({ technology }) {
//   const Icon = technology.icon;

//   return (
//     <a
//       href={technology.url}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#101a2c] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/25 hover:bg-[#142238]"
//       aria-label={`Visit official ${technology.name} website`}>
//       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300 transition-all duration-300 group-hover:bg-emerald-400 group-hover:text-[#080f1e]">
//         <Icon aria-hidden="true" focusable="false" className="h-4.75 w-4.75" />
//       </div>

//       <div className="min-w-0 flex-1">
//         <p className="truncate text-xs font-semibold text-slate-200">
//           {technology.name}
//         </p>

//         <p className="text-[10px] text-slate-500">{technology.category}</p>
//       </div>

//       <HiArrowUpRight className="h-3.5 w-3.5 shrink-0 text-emerald-400 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
//     </a>
//   );
// }

// export default function Footer() {
//   const shouldReduceMotion = useReducedMotion();

//   const reveal = shouldReduceMotion
//     ? {}
//     : {
//         initial: { opacity: 0, y: 18 },
//         whileInView: { opacity: 1, y: 0 },
//         viewport: { once: true, amount: 0.15 },
//         transition: { duration: 0.55, ease: "easeOut" },
//       };

//   return (
//     <footer
//       id="footer"
//       className="relative overflow-hidden rounded-2xl border-t border-white/[0.08] bg-[#080f1e] text-white">
//       {/* Background atmosphere */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -right-60 top-0 h-[450px] w-[450px] rounded-full bg-emerald-400/[0.05] blur-[130px]" />

//         <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-slate-400/[0.04] blur-[120px]" />

//         <div
//           className="absolute inset-0 opacity-[0.025]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.2) 1px, transparent 1px)",
//             backgroundSize: "56px 56px",
//           }}
//         />
//       </div>

//       <div className="relative mx-auto max-w-full px-5 sm:px-8 lg:px-10">
//         {/* CTA Section */}
//         <motion.div
//           {...reveal}
//           className="relative mx-auto max-w-5xl overflow-hidden border-b border-white/[0.08] py-16 sm:py-18">
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-emerald-400/[0.08]"
//           />

//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-emerald-400/[0.08]"
//           />

//           <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//             <div className="max-w-3xl">
//               <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-400/70">
//                 // let's build something meaningful
//               </p>

//               <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
//                 Have an idea?
//                 <span className="mt-1 block bg-gradient-to-r from-slate-400 via-white to-slate-500 bg-clip-text text-transparent">
//                   Let's make it real.
//                 </span>
//               </h2>

//               <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400">
//                 From developer resources to custom digital experiences, let's
//                 turn your next idea into something worth building.
//               </p>
//             </div>

//             <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0">
//               <a
//                 href="/#contact-section"
//                 className="group inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-400 px-6 py-4 text-sm font-semibold text-[#080f1e] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-300">
//                 Start a Project
//                 <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </a>

//               <Link
//                 to="/components"
//                 className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-[#101a2c] px-6 py-4 text-sm font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/25 hover:bg-[#142238]">
//                 Explore Resources
//                 <HiArrowRight className="h-4 w-4 text-emerald-400" />
//               </Link>
//             </div>
//           </div>
//         </motion.div>

//         {/* Main Footer Navigation */}
//         <motion.div
//           {...reveal}
//           className="mx-auto grid max-w-7xl gap-14 py-16 lg:grid-cols-[1.25fr_2fr]">
//           {/* Brand */}
//           <div>
//             <Link to="/" className="inline-flex items-center gap-3">
//               <img
//                 src="/logo-s.webp"
//                 alt="SyncXel"
//                 className="h-11 w-12 rounded-full border border-white/10 object-cover p-0.5"
//               />

//               <div>
//                 <span className="block text-2xl font-bold tracking-tight text-white">
//                   SyncXel
//                 </span>

//                 <span className="mt-0 block font-mono text-[9px] tracking-[0.2em] text-slate-500">
//                   DIGITAL EXPERIENCES
//                 </span>
//               </div>
//             </Link>

//             <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-400">
//               Building thoughtful digital experiences, useful developer
//               resources, and modern web solutions.
//             </p>

//             <div className="mt-6 flex flex-wrap gap-2">
//               {socialLinks.map((social) => {
//                 const Icon = social.icon;

//                 return (
//                   <a
//                     key={social.label}
//                     href={social.href}
//                     target={
//                       social.href.startsWith("http") ? "_blank" : undefined
//                     }
//                     rel={
//                       social.href.startsWith("http")
//                         ? "noopener noreferrer"
//                         : undefined
//                     }
//                     aria-label={social.label}
//                     className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101a2c] px-3 py-2.5 text-[11px] font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/30 hover:text-emerald-400">
//                     <Icon
//                       aria-hidden="true"
//                       focusable="false"
//                       className="h-3.5 w-3.5"
//                     />
//                     {social.label}
//                   </a>
//                 );
//               })}
//             </div>

//             <div className="mt-8 flex items-center gap-2 text-xs text-slate-500">
//               <HiMapPin className="h-4 w-4 text-emerald-400" />
//               Sri Lanka
//             </div>
//           </div>

//           {/* Navigation Columns */}
//           <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3">
//             <FooterColumn title="Platform" links={platformLinks} />
//             <FooterColumn title="Services" links={serviceLinks} />
//             <FooterColumn title="Explore" links={exploreLinks} />
//           </div>
//         </motion.div>

//         {/* Technology Resources */}
//         <motion.div
//           {...reveal}
//           className="mx-auto max-w-7xl border-y border-white/[0.08] py-12">
//           <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400/60">
//                 // technology_stack_and_resources
//               </p>

//               <h2 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
//                 Tech Stack & Resources
//               </h2>

//               <p className="mt-2 text-xs leading-6 text-slate-400">
//                 Technologies and tools behind modern digital experiences.
//               </p>
//             </div>

//             <span className="text-[10px] text-slate-500">
//               External links · Official websites
//             </span>
//           </div>

//           <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
//             {technologies.map((technology) => (
//               <TechnologyCard key={technology.name} technology={technology} />
//             ))}
//           </div>
//         </motion.div>

//         {/* Bottom Bar */}
//         <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 border-t border-white/[0.08] py-8 sm:flex-row sm:justify-between">
//           <p className="text-center text-[11px] text-slate-500 sm:text-left">
//             Copyright © {new Date().getFullYear()}{" "}
//             <span className="text-slate-300">SyncXel Web Solutions</span>. All
//             rights reserved.
//           </p>

//           <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
//             <Link
//               to="/legal"
//               className="text-[11px] text-slate-500 transition-colors hover:text-emerald-400">
//               Privacy & Terms
//             </Link>

//             <a
//               href="mailto:syncxelofficial@gmail.com"
//               className="text-[11px] text-slate-500 transition-colors hover:text-emerald-400">
//               Contact Us
//             </a>
//           </div>

//           <button
//             type="button"
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             className="group inline-flex items-center gap-2 text-[11px] font-medium text-slate-400 transition-colors hover:text-emerald-400">
//             Back to top
//             <HiArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1" />
//           </button>
//         </div>

//         {/* Brand Statement */}
//         <div className="relative mb-12 overflow-hidden py-4 pt-6 sm:mb-0 sm:py-5">
//           <p className="pointer-events-none select-none bg-gradient-to-b from-slate-700 via-white/20 to-slate-700 bg-clip-text text-center text-[clamp(4rem,13vw,24rem)] font-bold leading-none tracking-[-0.01em] text-transparent">
//             SYNCXEL .
//           </p>

//           <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.28em] text-slate-500">
//             Built with creativity. Powered by technology.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   HiArrowRight,
//   HiArrowUpRight,
//   HiArrowUp,
//   HiEnvelope,
//   HiMapPin,
// } from "react-icons/hi2";
// import { FaGithub, FaWhatsapp, FaReact, FaFigma } from "react-icons/fa";
// import {
//   SiTailwindcss,
//   SiTypescript,
//   SiNextdotjs,
//   SiFramer,
//   SiVite,
//   SiVercel,
// } from "react-icons/si";
// // import { FiDroplet } from "react-icons/fi";

// const resourceLinks = [
//   { label: "Free Components", href: "/components" },
//   { label: "Pro UI Packs", href: "/ui-packs" },
//   { label: "Templates", href: "/templates" },
//   { label: "Documentation", href: "/docs" },
// ];

// const studioLinks = [
//   { label: "Custom Websites", href: "/services" },
//   { label: "Selected Work", href: "/projects" },
//   { label: "Why Syncxel", href: "/#why-syncxel" },
//   { label: "Start a Project", href: "/contact" },
// ];

// const companyLinks = [
//   { label: "Developer Hub", href: "/#dev-hub" },
//   { label: "Agency Hub", href: "/#agency-hub" },
//   { label: "FAQs", href: "/contact#faq" },
//   { label: "Contact Us", href: "/contact" },
// ];

// const techStack = [
//   { name: "React", icon: FaReact },
//   { name: "Next.js", icon: SiNextdotjs },
//   { name: "TypeScript", icon: SiTypescript },
//   { name: "Tailwind CSS", icon: SiTailwindcss },
//   { name: "Motion", icon: SiFramer },
//   { name: "Vite", icon: SiVite },
//   { name: "Figma", icon: FaFigma },
//   { name: "Vercel", icon: SiVercel },
// ];

// const socialLinks = [
//   {
//     label: "GitHub",
//     href: "https://github.com/lakshan-beast/SyncXel",
//     icon: FaGithub,
//   },
//   {
//     label: "WhatsApp",
//     href: "https://wa.me/94707046840",
//     icon: FaWhatsapp,
//   },
//   {
//     label: "Email",
//     href: "mailto:syncxelofficial@gmail.com",
//     icon: HiEnvelope,
//   },
// ];

// function FooterLink({ href, children }) {
//   const className =
//     "group inline-flex w-fit items-center gap-1.5 text-[13px] text-[#A1A1AA] transition-colors duration-200 hover:text-emerald-400";

//   if (href.startsWith("http") || href.startsWith("mailto:")) {
//     return (
//       <a
//         href={href}
//         className={className}
//         target={href.startsWith("http") ? "_blank" : undefined}
//         rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
//         {children}
//         {href.startsWith("http") && (
//           <HiArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
//         )}
//       </a>
//     );
//   }

//   if (href.includes("#")) {
//     return (
//       <a href={href} className={className}>
//         {children}
//       </a>
//     );
//   }

//   return (
//     <Link to={href} className={className}>
//       {children}
//     </Link>
//   );
// }

// function FooterColumn({ title, links }) {
//   return (
//     <div>
//       <h3 className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAFAFA]">
//         {title}
//       </h3>
//       <ul className="flex flex-col gap-2.5">
//         {links.map((link) => (
//           <li key={link.label}>
//             <FooterLink href={link.href}>{link.label}</FooterLink>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default function Footer() {
//   const shouldReduceMotion = useReducedMotion();

//   const reveal = shouldReduceMotion
//     ? {}
//     : {
//         initial: { opacity: 0, y: 18 },
//         whileInView: { opacity: 1, y: 0 },
//         viewport: { once: true, amount: 0.15 },
//         transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
//       };

//   return (
//     <footer
//       id="footer"
//       className="relative overflow-hidden border-t border-white/0 bg-[#060D20] text-[#DCEBFF] ">
//       {/* className="relative overflow-hidden border-t border-white/0 bg-[#050507] text-[#FAFAFA] "> */}
//       {/* Top 1px Specular Emerald Highlight */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
//       />

//       {/* Subtle Ambient Atmosphere */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 overflow-hidden ">
//         <div className="absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.07] blur-[140px]" />
//         <div
//           className="absolute inset-0 opacity-[0.35]"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)",
//             backgroundSize: "64px 64px",
//             maskImage:
//               "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
//             WebkitMaskImage:
//               "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 100%)",
//           }}
//         />
//       </div>

//       <div className="relative mx-auto max-w-full px-5 sm:px-8 lg:px-40 ">
//         {/* Studio CTA Banner */}
//         <motion.div {...reveal} className="pt-16 sm:pt-20">
//           <div className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#0B0B0E]/90 p-7 sm:p-10 lg:p-12 max-w-5xl mx-auto">
//             {/* Inner Top Highlight */}
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/20 hover:bg-emerald-300 blur-[90px]"
//             />

//             <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
//               <div className="max-w-2xl">
//                 <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py- text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-300">
//                   <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
//                   Available for new projects
//                 </span>

//                 <h2 className="mt-5 font-heading text-3xl font-bold leading-[1.06] tracking-[-0.04em] text-[#FAFAFA] sm:text-4xl lg:text-5xl">
//                   Have an idea?
//                   <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
//                     Let&apos;s build it better.
//                   </span>
//                 </h2>

//                 <p className="mt-4 max-w-lg text-sm leading-tight sm:leading-relaxed text-[#A1A1AA]">
//                   From production-grade React UI kits to custom brand flagships,
//                   partner with Syncxel Studio to launch faster.
//                 </p>
//               </div>

//               <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
//                 <Link
//                   to="/contact"
//                   className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-emerald-400 px-6 text-sm font-bold text-[#050507] shadow-[0_0_30px_-5px_rgba(52,211,153,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300">
//                   Start a Project
//                   <HiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//                 </Link>

//                 {/* <motion.button
//                   whileHover="hover"
//                   whileTap={{ scale: 0.95 }}
//                   // onClick={onClick}
//                   className="relative overflow-hidden px-8 py-3.5 bg-[#08120d] border-2 border-emerald-500/50 text-emerald-300 font-baloo text-xs font-bold rounded-2xl cursor-pointer group select-none shadow-[0_10px_25px_rgba(16,185,129,0.2)]">
//                   <span className="relative z-10 flex items-center gap-2.5 group-hover:text-slate-950 transition-colors duration-300">
//                     <FiDroplet className="w-4 h-4 text-emerald-400 group-hover:text-slate-950 transition-colors duration-300" />
//                     Start Project
//                   </span>
//                   <motion.span
//                     variants={{ hover: { y: "0%" } }}
//                     initial={{ y: "100%" }}
//                     transition={{ duration: 0.35, ease: "easeInOut" }}
//                     className="absolute inset-0 bg-emerald-400 z-0 pointer-events-none"
//                   />
//                 </motion.button> */}

//                 <Link
//                   to="/components"
//                   className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-6 text-sm font-semibold text-[#FAFAFA] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-white/[0.06]">
//                   Explore UI
//                   <HiArrowRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:translate-x-0.5" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Main Footer Grid */}
//         <motion.div
//           {...reveal}
//           className="grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
//           {/* Brand Column */}
//           <div>
//             <Link to="/" className="group inline-flex items-center gap-3">
//               <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-emerald-500/25 bg-[#121215] p-0.5 transition-colors group-hover:border-emerald-400/50">
//                 <img
//                   src="/logo-n.webp"
//                   alt="Syncxel Studio"
//                   className="h-full w-full rounded-[9px] object-cover"
//                 />
//               </div>

//               <div className="flex items-baseline gap-1.5">
//                 <span className="font-heading text-2xl font-bold tracking-tight text-[#FAFAFA]">
//                   Syncxel
//                 </span>
//                 <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#FF5C7A]">
//                   Studio
//                 </span>
//               </div>
//             </Link>

//             <p className="mt-5 max-w-xs text-sm leading-tight sm:leading-relaxed text-[#A1A1AA]">
//               Premium React UI components, production templates, and bespoke web
//               engineering for ambitious brands.
//             </p>

//             {/* Social Pills */}
//             <div className="mt-6 flex flex-wrap gap-2">
//               {socialLinks.map((social) => {
//                 const Icon = social.icon;
//                 return (
//                   <a
//                     key={social.label}
//                     href={social.href}
//                     target={
//                       social.href.startsWith("http") ? "_blank" : undefined
//                     }
//                     rel={
//                       social.href.startsWith("http")
//                         ? "noopener noreferrer"
//                         : undefined
//                     }
//                     aria-label={social.label}
//                     className="inline-flex items-center gap-2 rounded-xl border border-white/[0.18] bg-[#0B0B0E] px-5 py-2 text-xs font-medium text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-400">
//                     <Icon className="h-3.5 w-3.5" aria-hidden="true" />
//                     {social.label}
//                   </a>
//                 );
//               })}
//             </div>

//             <div className="mt-6 inline-flex items-center gap-2 tracking-wide text-[11px] text-zinc-500">
//               <HiMapPin className="h-3.5 w-3.5 text-emerald-400" />
//               Based in Sri Lanka • Shipping Worldwide
//             </div>
//           </div>

//           {/* 3-Column Sitemap */}
//           <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
//             <FooterColumn title="Resources" links={resourceLinks} />
//             <FooterColumn title="Studio" links={studioLinks} />
//             <FooterColumn title="Company" links={companyLinks} />
//           </div>
//         </motion.div>

//         {/* Minimal Single-Row Built-With Stack Strip */}
//         <motion.div
//           {...reveal}
//           className="flex flex-col items-start justify-between gap-4 border-y border-white/[0.07] py-6 md:flex-row md:items-center">
//           <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
//             Engineered with
//           </span>

//           <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
//             {techStack.map((tech) => {
//               const Icon = tech.icon;
//               return (
//                 <div
//                   key={tech.name}
//                   className="group flex items-center gap-2.5 text-zinc-500 transition-colors hover:text-zinc-200">
//                   <Icon
//                     className="h-3.5 w-3.5 transition-colors group-hover:text-emerald-400"
//                     aria-hidden="true"
//                   />
//                   <span className="text-xs font-medium">{tech.name}</span>
//                 </div>
//               );
//             })}
//           </div>
//         </motion.div>

//         {/* Bottom Legal & Back-to-Top Bar */}
//         <div className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
//           <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500">
//             <Link
//               to="/legal#privacy"
//               className="transition-colors hover:text-emerald-400">
//               Privacy Policy
//             </Link>
//             <Link
//               to="/legal#terms"
//               className="transition-colors hover:text-emerald-400">
//               Terms
//             </Link>
//             <Link
//               to="/legal#license"
//               className="transition-colors hover:text-emerald-400">
//               License
//             </Link>
//           </div>

//           <p className="text-center text-xs text-zinc-500">
//             Copyrights © {new Date().getFullYear()}{" "}
//             <span className="text-zinc-300">Syncxel Studio</span>. All rights
//             reserved.
//           </p>

//           <button
//             type="button"
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             className="group inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0B0B0E] px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-400">
//             Top
//             <HiArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
//           </button>
//         </div>

//         {/* Subtle Architectural Brand Watermark */}
//         <div className="relative overflow-hidden pb-6 pt-2 max-w-4xl mx-auto">
//           <p className="pointer-events-none select-none bg-gradient-to-b from-emerald-500/[0.6] via-white/[0.3] to-transparent bg-clip-text text-center font-heading text-[clamp(3.2rem,11.5vw,10.5rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-transparent">
//             SYNCXEL STUDIO
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// import React, { useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import { Link } from "react-router-dom";
// import {
//   LuChevronsRight,
//   LuArrowRight,
//   LuArrowUpRight,
//   LuArrowUp,
//   LuMail,
//   LuMapPin,
// } from "react-icons/lu";
// import { FaGithub, FaWhatsapp, FaTelegram, FaReact } from "react-icons/fa6";
// import {
//   SiTailwindcss,
//   SiTypescript,
//   SiNextdotjs,
//   SiSupabase,
//   SiFramer,
//   SiVite,
//   SiVercel,
// } from "react-icons/si";
// import { STUDIO_CONFIG, getWhatsAppLink } from "../../../data/siteData";
// import LegalModal from "./LegalModal";

// const resourceLinks = [
//   { label: "Free Components", href: "/components" },
//   { label: "Pro UI Packs", href: "/ui-packs" },
//   { label: "Templates", href: "/templates" },
//   { label: "Documentation", href: "/docs", badge: "SOON" },
// ];

// const studioLinks = [
//   { label: "Custom Websites", href: "/services" },
//   { label: "Work & Live Demos", href: "/projects" },
//   { label: "Why Syncxel", href: "/#why-syncxel" },
//   { label: "Start a Project", href: "/contact" },
// ];

// const companyLinks = [
//   { label: "Business Hub", href: "/#business-hub" },
//   { label: "Developer Hub", href: "/#dev-hub" },
//   { label: "FAQs", href: "/contact#faq" },
//   { label: "Contact & Quote", href: "/contact" },
// ];

// const techStack = [
//   { name: "React", icon: FaReact },
//   { name: "Next.js", icon: SiNextdotjs },
//   { name: "TypeScript", icon: SiTypescript },
//   { name: "Tailwind CSS", icon: SiTailwindcss },
//   { name: "Supabase", icon: SiSupabase },
//   { name: "Motion", icon: SiFramer },
//   { name: "Vite", icon: SiVite },
//   { name: "Vercel", icon: SiVercel },
// ];

// function FooterLink({ href, badge, children }) {
//   const className =
//     "group inline-flex w-fit items-center gap-2 text-[13px] font-medium text-[#1A1A1A]/75 transition-colors duration-200 hover:text-[#1A1A1A]";

//   const content = (
//     <>
//       <span className="h-1 w-1 rounded-full bg-[#1A1A1A]/30 transition-all duration-200 group-hover:w-2 group-hover:bg-[#F98B1D]" />
//       <span>{children}</span>
//       {badge && (
//         <span className="rounded bg-[#1A1A1A]/10 px-1.5 py-0.5 font-pixel text-[8px] tracking-wider text-[#1A1A1A]/70">
//           {badge}
//         </span>
//       )}
//       {href.startsWith("http") && (
//         <LuArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
//       )}
//     </>
//   );

//   if (href.startsWith("http") || href.startsWith("mailto:")) {
//     return (
//       <a
//         href={href}
//         className={className}
//         target={href.startsWith("http") ? "_blank" : undefined}
//         rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
//         {content}
//       </a>
//     );
//   }

//   if (href.includes("#")) {
//     return (
//       <a href={href} className={className}>
//         {content}
//       </a>
//     );
//   }

//   return (
//     <Link to={href} className={className}>
//       {content}
//     </Link>
//   );
// }

// function FooterColumn({ title, links }) {
//   return (
//     <div>
//       <h3 className="mb-4 font-pixel text-[10px] uppercase tracking-[0.16em] text-[#1A1A1A]">
//         {title}
//       </h3>
//       <ul className="flex flex-col gap-2.5">
//         {links.map((link) => (
//           <li key={link.label}>
//             <FooterLink href={link.href} badge={link.badge}>
//               {link.label}
//             </FooterLink>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default function Footer() {
//   const shouldReduceMotion = useReducedMotion();
//   const [legalModal, setLegalModal] = useState({ open: false, tab: "terms" });

//   const openLegal = (tab) => setLegalModal({ open: true, tab });

//   const whatsappUrl = getWhatsAppLink(
//     "Hi Syncxel Studio! I'd like to discuss a custom website or UI project.",
//   );

//   const rawTelegram = (
//     STUDIO_CONFIG.telegramNumber ||
//     STUDIO_CONFIG.whatsappNumber ||
//     ""
//   ).trim();
//   const telegramUrl = rawTelegram.startsWith("http")
//     ? rawTelegram
//     : /^\+?\d+$/.test(rawTelegram.replace(/\s+/g, ""))
//       ? `https://t.me/+${rawTelegram.replace(/\D/g, "")}`
//       : `https://t.me/${rawTelegram.replace(/^@/, "")}`;

//   const socialLinks = [
//     {
//       label: "GitHub",
//       href: "https://github.com/lakshan-beast",
//       icon: FaGithub,
//     },
//     {
//       label: "WhatsApp",
//       href: whatsappUrl,
//       icon: FaWhatsapp,
//     },
//     {
//       label: "Telegram",
//       href: telegramUrl,
//       icon: FaTelegram,
//     },
//     {
//       label: "Email",
//       href: `mailto:${STUDIO_CONFIG.email}`,
//       icon: LuMail,
//     },
//   ];

//   const reveal = shouldReduceMotion
//     ? {}
//     : {
//         initial: { opacity: 0, y: 18 },
//         whileInView: { opacity: 1, y: 0 },
//         viewport: { once: true, amount: 0.12 },
//         transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
//       };

//   return (
//     <>
//       <footer
//         id="footer"
//         className="relative overflow-hidden border-t border-[#1A1A1A]/12 bg-[#DCD9D3] text-[#1A1A1A]">
//         {/* Subtle Architectural Grid Texture */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 opacity-45"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(26,26,26,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,26,26,0.035) 1px, transparent 1px)",
//             backgroundSize: "48px 48px",
//           }}
//         />

//         <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
//           {/* STUDIO CTA BANNER (High-Contrast Charcoal + Tangerine Block) */}
//           <motion.div {...reveal} className="pt-14 sm:pt-18">
//             <div className="relative overflow-hidden rounded-3xl border border-[#1A1A1A]/15 bg-[#1A1A1A] p-7 sm:p-10 lg:p-12 text-white shadow-lg">
//               {/* Decorative Pixel-Block Corner Accent */}
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute top-4 right-4 hidden sm:grid grid-cols-3 gap-1 opacity-25">
//                 <span className="h-3 w-3 bg-[#F98B1D]" />
//                 <span className="h-3 w-3 bg-transparent" />
//                 <span className="h-3 w-3 bg-white" />
//                 <span className="h-3 w-3 bg-transparent" />
//                 <span className="h-3 w-3 bg-[#F98B1D]" />
//                 <span className="h-3 w-3 bg-transparent" />
//               </div>

//               <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
//                 <div className="max-w-2xl">
//                   <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 font-pixel text-[10px] uppercase tracking-wider text-[#F98B1D]">
//                     <span className="h-1.5 w-1.5 rounded-full bg-[#F98B1D] animate-pulse" />
//                     Available for new projects
//                   </span>

//                   <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-tight text-white">
//                     Have an idea?
//                     <span className="mt-1 block text-[#F98B1D]">
//                       Let&apos;s build it better.
//                     </span>
//                   </h2>

//                   <p className="mt-4 max-w-lg text-xs sm:text-sm leading-relaxed text-[#E4E2DF]/75">
//                     From custom fashion &amp; brand storefronts to
//                     production-ready React UI systems — partner with Syncxel
//                     Studio to launch faster.
//                   </p>
//                 </div>

//                 <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
//                   <Link
//                     to="/contact"
//                     className="group inline-flex items-center gap-3.5 rounded-xl bg-[#F98B1D] hover:bg-[#E0760C] pl-5 pr-2 py-2 font-pixel text-[11px] sm:text-xs uppercase tracking-wider text-[#1A1A1A] transition-all duration-200 shadow-sm">
//                     <span>START A PROJECT</span>
//                     <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5">
//                       <LuChevronsRight className="h-4 w-4" />
//                     </span>
//                   </Link>

//                   <Link
//                     to="/components"
//                     className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/[0.14] px-5 font-pixel text-[11px] sm:text-xs uppercase tracking-wider text-white transition-all duration-200">
//                     <span>EXPLORE UI</span>
//                     <LuArrowRight className="h-4 w-4 text-[#F98B1D] transition-transform group-hover:translate-x-0.5" />
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </motion.div>

//           {/* MAIN FOOTER GRID */}
//           <motion.div
//             {...reveal}
//             className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.35fr_2fr]">
//             {/* Brand Column */}
//             <div>
//               <Link
//                 to="/"
//                 className="group inline-flex items-center gap-3 select-none">
//                 {/* Interlocking Dual-Block Diamond Mark */}
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#1A1A1A]/12 bg-[#ECEAE7] shadow-2xs transition-transform duration-200 group-hover:scale-105">
//                   <svg
//                     viewBox="0 0 44 30"
//                     className="w-6 h-4.5"
//                     fill="none"
//                     xmlns="http://www.w3.org/2000/svg">
//                     <path
//                       d="M15 3L27 15L15 27L3 15L15 3Z"
//                       stroke="#1A1A1A"
//                       strokeWidth="4.2"
//                     />
//                     <path
//                       d="M29 3L41 15L29 27L17 15L29 3Z"
//                       stroke="#F98B1D"
//                       strokeWidth="4.2"
//                     />
//                     <path d="M21 9L27 15" stroke="#1A1A1A" strokeWidth="4.4" />
//                   </svg>
//                 </div>

//                 <div className="flex items-baseline gap-2">
//                   <span className="text-2xl font-bold tracking-tight text-[#1A1A1A]">
//                     Syncxel
//                   </span>
//                   <span className="rounded bg-[#1A1A1A] px-1.5 py-0.5 font-pixel text-[10px] uppercase tracking-wider text-[#E4E2DF]">
//                     STUDIO
//                   </span>
//                 </div>
//               </Link>

//               <p className="mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
//                 Custom web engineering, conversion-focused storefronts, and
//                 reusable React + Tailwind UI systems crafted with precision.
//               </p>

//               {/* Tactile Social & Direct Contact Pills */}
//               <div className="mt-6 flex flex-wrap gap-2">
//                 {socialLinks.map((social) => {
//                   const Icon = social.icon;
//                   return (
//                     <a
//                       key={social.label}
//                       href={social.href}
//                       target={
//                         social.href.startsWith("http") ? "_blank" : undefined
//                       }
//                       rel={
//                         social.href.startsWith("http")
//                           ? "noopener noreferrer"
//                           : undefined
//                       }
//                       aria-label={social.label}
//                       className="inline-flex items-center gap-2 rounded-xl border border-[#1A1A1A]/12 bg-[#ECEAE7] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white">
//                       <Icon className="h-3.5 w-3.5 text-[#F98B1D]" />
//                       <span>{social.label}</span>
//                     </a>
//                   );
//                 })}
//               </div>

//               <div className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-[#1A1A1A]/65">
//                 <LuMapPin className="h-3.5 w-3.5 text-[#F98B1D]" />
//                 <span>
//                   Based in {STUDIO_CONFIG.location} • Shipping Worldwide
//                 </span>
//               </div>
//             </div>

//             {/* 3-Column Sitemap */}
//             <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
//               <FooterColumn title="Resources" links={resourceLinks} />
//               <FooterColumn title="Studio" links={studioLinks} />
//               <FooterColumn title="Company" links={companyLinks} />
//             </div>
//           </motion.div>

//           {/* MINIMAL SINGLE-ROW BUILT-WITH STACK STRIP */}
//           <motion.div
//             {...reveal}
//             className="flex flex-col items-start justify-between gap-4 border-y border-[#1A1A1A]/10 py-5 md:flex-row md:items-center">
//             <span className="font-pixel text-[10px] uppercase tracking-[0.18em] text-[#1A1A1A]/60">
//               ENGINEERED WITH
//             </span>

//             <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
//               {techStack.map((tech) => {
//                 const Icon = tech.icon;
//                 return (
//                   <div
//                     key={tech.name}
//                     className="group flex items-center gap-2 text-[#1A1A1A]/70 transition-colors hover:text-[#1A1A1A]">
//                     <Icon
//                       className="h-3.5 w-3.5 transition-colors group-hover:text-[#F98B1D]"
//                       aria-hidden="true"
//                     />
//                     <span className="text-xs font-semibold">{tech.name}</span>
//                   </div>
//                 );
//               })}
//             </div>
//           </motion.div>

//           {/* BOTTOM LEGAL MODAL TRIGGERS & BACK-TO-TOP BAR */}
//           <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
//             <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-[#1A1A1A]/75">
//               <button
//                 type="button"
//                 onClick={() => openLegal("terms")}
//                 className="transition-colors hover:text-[#F98B1D] cursor-pointer">
//                 Terms of Service
//               </button>
//               <button
//                 type="button"
//                 onClick={() => openLegal("licenses")}
//                 className="transition-colors hover:text-[#F98B1D] cursor-pointer">
//                 Licenses &amp; Refunds
//               </button>
//               <button
//                 type="button"
//                 onClick={() => openLegal("privacy")}
//                 className="transition-colors hover:text-[#F98B1D] cursor-pointer">
//                 Privacy Policy
//               </button>
//             </div>

//             <p className="text-center text-xs text-[#1A1A1A]/65">
//               Copyright © {new Date().getFullYear()}{" "}
//               <span className="font-bold text-[#1A1A1A]">Syncxel Studio</span>.
//               All rights reserved.
//             </p>

//             <button
//               type="button"
//               onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//               className="group inline-flex items-center gap-1.5 rounded-xl border border-[#1A1A1A]/12 bg-[#ECEAE7] px-3.5 py-2 font-pixel text-[10px] uppercase tracking-wider text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white cursor-pointer">
//               <span>TOP</span>
//               <LuArrowUp className="h-3.5 w-3.5 text-[#F98B1D] transition-transform group-hover:-translate-y-0.5" />
//             </button>
//           </div>

//           {/* SUBTLE ARCHITECTURAL PIXEL WATERMARK */}
//           <div className="relative overflow-hidden pb-6 pt-2">
//             <p
//               aria-hidden="true"
//               className="pointer-events-none select-none text-center font-pixel text-[clamp(2.1rem,8.8vw,7.6rem)] leading-none tracking-tight text-white/85">
//               SYNCXEL STUDIO
//             </p>
//           </div>
//         </div>
//       </footer>

//       {/* Real-World Policies, Licenses & Privacy Modal */}
//       <LegalModal
//         isOpen={legalModal.open}
//         initialTab={legalModal.tab}
//         onClose={() => setLegalModal((prev) => ({ ...prev, open: false }))}
//       />
//     </>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LuChevronsRight,
  LuChevronUp,
  LuArrowUpRight,
  LuCopy,
  LuCheck,
  LuShieldCheck,
} from "react-icons/lu";
import { FaWhatsapp, FaTelegram, FaGithub } from "react-icons/fa6";
import { STUDIO_CONFIG, getWhatsAppLink } from "../../../data/siteData";
import LegalModal from "../../home/LegalModal";

const STUDIO_NAV = [
  { code: "01", label: "Home", path: "/" },
  { code: "02", label: "Services & Options", path: "/services" },
  { code: "03", label: "Work & Live Demos", path: "/projects" },
  { code: "04", label: "Start a Project", path: "/contact" },
];

const DEVHUB_NAV = [
  { code: "01", label: "Free Components", path: "/components", tag: "100+" },
  { code: "02", label: "Pro UI Packs", path: "/ui-packs", tag: "8 PACKS" },
  { code: "03", label: "Website Templates", path: "/templates", tag: "REACT" },
  { code: "04", label: "Documentation", path: "/docs", tag: "SOON" },
];

export default function Footer() {
  const [legalModal, setLegalModal] = useState({ open: false, tab: "terms" });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lkTime, setLkTime] = useState("");

  const openLegal = (tab) => setLegalModal({ open: true, tab });

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLkTime(formatted);
      } catch {
        setLkTime("IST (UTC+5:30)");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const whatsappUrl = getWhatsAppLink(
    "Hi Syncxel Studio! I visited your website and would like to discuss a project.",
  );

  const rawTelegram = (
    STUDIO_CONFIG.telegramNumber ||
    STUDIO_CONFIG.whatsappNumber ||
    ""
  ).trim();
  const telegramUrl = rawTelegram.startsWith("http")
    ? rawTelegram
    : /^\+?\d+$/.test(rawTelegram.replace(/\s+/g, ""))
      ? `https://t.me/+${rawTelegram.replace(/\D/g, "")}`
      : `https://t.me/${rawTelegram.replace(/^@/, "")}`;

  return (
    <>
      <footer
        id="footer"
        className="relative w-full overflow-hidden bg-[#D5D1C9] text-[#1A1A1A] border-t border-[#1A1A1A]/15 pt-24 sm:pt-28 pb-10 select-none rounded-t-3xl">
        {/* TOP-CENTER STEPPED ARCHITECTURAL DOCK */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="group relative bg-[#F3F1ED] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white px-9 sm:px-12 pt-2.5 pb-3 rounded-b-2xl border-x border-b border-[#1A1A1A]/15 flex flex-col items-center gap-1 transition-colors duration-200 cursor-pointer shadow-xs">
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-0 -left-5 w-6 h-5 bg-[#F3F1ED] group-hover:bg-[#1A1A1A] rounded-bl-xl border-b border-[#1A1A1A]/15 transition-colors duration-200"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-0 -right-5 w-6 h-5 bg-[#F3F1ED] group-hover:bg-[#1A1A1A] rounded-br-xl border-b border-[#1A1A1A]/15 transition-colors duration-200"
            />

            <LuChevronUp className="w-4 h-4 text-[#F98B1D] transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase">
              BACK TO TOP
            </span>
          </button>
        </div>

        {/* DECORATIVE CORNER PIXEL CLUSTERS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-8 right-8 hidden md:grid grid-cols-3 gap-1.5 opacity-70">
          <span className="w-4 h-4 bg-[#C4BFB6]" />
          <span className="w-4 h-4 bg-transparent" />
          <span className="w-4 h-4 bg-white/90" />
          <span className="w-4 h-4 bg-transparent" />
          <span className="w-4 h-4 bg-[#F98B1D]/45" />
          <span className="w-4 h-4 bg-[#C4BFB6]" />
        </div>

        {/* MAIN ARCHITECTURAL CONTENT CONTAINER */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
          {/* UPPER MODULAR BENTO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* LEFT MODULE (7 Cols): Crisp Ivory-Stone Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-7 sm:p-10 lg:p-11 flex flex-col justify-between shadow-[0_2px_12px_rgba(26,26,26,0.04)]">
              <div>
                {/* Top Index + Availability Pill */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                  <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#1A1A1A]/65">
                    ( 5 / 5 ) STUDIO TERMINAL
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#1A1A1A] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F98B1D] animate-pulse" />
                    OPEN FOR PROJECTS
                  </span>
                </div>

                {/* Stepped Architectural Display Headline */}
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-4xl xl:text-[2.6rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.08]">
                    HAVE AN IDEA?
                  </h2>
                  <p className="pl-4 sm:pl-10 text-2xl sm:text-4xl xl:text-[2.6rem] font-semibold uppercase tracking-tight text-[#1A1A1A] leading-[1.08]">
                    LET&apos;S BUILD IT
                  </p>
                  <p className="pl-8 sm:pl-20 text-2xl sm:text-4xl xl:text-[2.6rem] font-bold uppercase tracking-tight text-[#F98B1D] leading-[1.08]">
                    WITH PRECISION.
                  </p>
                </div>

                <p className="mt-6 max-w-lg text-xs sm:text-sm leading-relaxed text-[#1A1A1A]/75">
                  Custom fashion &amp; brand storefronts, live customizable
                  demos, and modular React + Tailwind UI kits engineered by{" "}
                  <span className="font-semibold text-[#1A1A1A]">
                    {STUDIO_CONFIG.founder}
                  </span>
                  .
                </p>
              </div>

              {/* Bottom CTA + Direct Channel Bar */}
              <div className="mt-3 pt-4 border-t border-[#1A1A1A]/10 flex flex-wrap items-center justify-between sm:justify-normal gap-2 ">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-5 justify-between bg-[#F98B1D] hover:bg-[#E0760C] text-[#1A1A1A] font-mono text-[11px] sm:text-xs tracking-wider uppercase rounded-4xl pl-6 pr-1.5 py-2 sm:py-1 sm:pr-1 transition-all duration-200 shadow-xs w-full sm:w-fit">
                  <span>START PROJECT</span>
                  <span className="w-10 h-10 sm:w-9 sm:h-9 rounded-4xl bg-white flex items-center justify-center text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#E0760C]">
                    <LuChevronsRight className="w-4 h-4 " />
                  </span>
                </Link>

                {/* Instant Email Copy Chip */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group inline-flex items-center justify-between gap-3.5 rounded-xl border border-[#1A1A1A]/14 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white px-4 py-3 sm:py-2.5 text-xs font-mono text-[#1A1A1A] transition-colors cursor-pointer w-full sm:w-fit"
                  title="Click to copy studio email">
                  <span>{STUDIO_CONFIG.email}</span>
                  {copiedEmail ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#F98B1D]">
                      <LuCheck className="w-3.5 h-3.5" />
                      COPIED
                    </span>
                  ) : (
                    <LuCopy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* RIGHT MODULE (5 Cols): Separated Directory Cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5 flex flex-col justify-between gap-5">
              {/* Box 01: Studio Navigation */}
              <div className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/70">
                    01 // STUDIO PAGES
                  </span>
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#1A1A1A]" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STUDIO_NAV.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="group flex items-center justify-between rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white px-3.5 py-3 text-xs font-semibold transition-all duration-150">
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#F98B1D]">
                          {item.code}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <LuArrowUpRight className="w-3.5 h-3.5 opacity-45 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Box 02: DevHub Vault */}
              <div className="rounded-2xl border border-[#1A1A1A]/14 bg-[#F3F1ED] p-6 shadow-[0_2px_12px_rgba(26,26,26,0.04)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A1A1A]/70">
                    02 // DEVHUB VAULT
                  </span>
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#F98B1D]" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DEVHUB_NAV.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="group flex items-center justify-between rounded-xl border border-[#1A1A1A]/10 bg-[#E4E2DF] hover:bg-[#1A1A1A] hover:text-white px-3.5 py-3 text-xs font-semibold transition-all duration-150">
                      <span className="truncate">{item.label}</span>
                      <span className="ml-2 shrink-0 rounded bg-[#1A1A1A]/10 group-hover:bg-[#F98B1D] group-hover:text-[#1A1A1A] px-1.5 py-0.5 font-mono text-[9px] font-bold">
                        {item.tag}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Box 03: Direct Social & Chat Docks */}
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 rounded-xl  bg-[#e9f3eb] hover:bg-[#d0f0d7] text-[#00ff33] py-3.5 px-3 text-xs font-semibold transition-colors shadow-2xs">
                  <FaWhatsapp className="w-5 h-5 text-[#25D366]" />
                  <span  className="hidden sm:flex">WhatsApp</span>
                </a>

                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 rounded-xl border border-[#1A1A1A]/14 bg-[#eaeff3] hover:bg-[#d7e5f0] text-[#1A1A1A] py-3.5 px-3 text-xs font-semibold transition-colors shadow-2xs">
                  <FaTelegram className="w-5 h-5 text-[#229ED9]" />
                  <span className="hidden sm:flex">Telegram</span>
                </a>

                <a
                  href="https://github.com/lakshan-beast"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 rounded-xl border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-white text-[#1A1A1A] py-3.5 px-3 text-xs font-semibold transition-colors shadow-2xs">
                  <FaGithub className="w-5 h-5 text-[#1A1A1A]" />
                  <span  className="hidden sm:flex">GitHub</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* DEDICATED GIANT WHITE PIXEL WATERMARK BAND (Zero Text Overlap) */}
          <div
            aria-hidden="true"
            className="pointer-events-none my-8 sm:my-10 flex flex-col sm:flex-row items-center justify-between gap-2 overflow-hidden px-1">
            <span className="font-pixel text-[2.6rem] sm:text-[4.2rem] lg:text-[6.2rem] leading-none tracking-tight text-white/85">
              Syncxel
            </span>
            <span className="font-pixel text-[2.6rem] sm:text-[4.2rem] lg:text-[6.2rem] leading-none tracking-tight text-white/85">
              Studio
            </span>
          </div>

          {/* BOTTOM ARCHITECTURAL STATUS & LEGAL BAR */}
          <div className="pt-6 border-t border-[#1A1A1A]/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            {/* Brand & Live Location Telemetry */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
              <div className="inline-flex items-center gap-2 font-bold text-[#1A1A1A]">
                <span className="w-2.5 h-2.5 rounded-3xl bg-[#F98B1D] animate-ping" />
                <span>SYNCXEL STUDIO</span>
              </div>
              <span className="hidden sm:block text-[#1A1A1A]/20">|</span>
              <span className="font-mono text-[11px] font-medium text-[#1A1A1A]/75">
                KANDY, LK • {lkTime}
              </span>
            </div>

            {/* Real-World Legal Modal Triggers */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => openLegal("terms")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer">
                <LuShieldCheck className="w-3.5 h-3.5 text-[#F98B1D]" />
                <span>TERMS [6]</span>
              </button>

              <button
                type="button"
                onClick={() => openLegal("licenses")}
                className="rounded-lg border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer">
                LICENSES &amp; REFUNDS
              </button>

              <button
                type="button"
                onClick={() => openLegal("privacy")}
                className="rounded-lg border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer">
                PRIVACY
              </button>
            </div>

            {/* Copyright */}
            <p className="font-mono text-[11px] font-medium text-[#1A1A1A]/70 text-center">
              © {new Date().getFullYear()} SYNCXEL STUDIO. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>

      {/* Real-World Policies, Licenses & Privacy Modal */}
      <LegalModal
        isOpen={legalModal.open}
        initialTab={legalModal.tab}
        onClose={() => setLegalModal((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
