// import { useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { IoClose } from "react-icons/io5";
// import { IoIosArrowDown } from "react-icons/io";
// import { FaBarsStaggered } from "react-icons/fa6";
// import { motion, AnimatePresence } from "framer-motion";

// export default function NavBar() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const closeMenu = () => setMobileMenuOpen(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   const handleNavClick = (e, targetId) => {
//     e.preventDefault();
//     if (location.pathname !== "/") {
//       navigate("/");
//       setTimeout(() => {
//         const element = document.getElementById(targetId);
//         if (element) {
//           element.scrollIntoView({ behavior: "smooth" });
//         }
//       }, 100);
//     } else {
//       const element = document.getElementById(targetId);
//       if (element) {
//         element.scrollIntoView({ behavior: "smooth" });
//       }
//     }
//   };

//   return (
//     <motion.header
//       initial={{ y: -50, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.6, ease: "easeOut" }}
//       className="fixed top-0 left-0 right-0 px-3 sm:px-8 lg:px-0 pt-3 lg:pt-0 z-50 ">
//       {/* Nav Container - Clean White & Black DevSync Style */}
//       <nav className="w-full max-w-7xl lg:max-w-full mx-auto bg-white/90 backdrop-blur-sm border-2 border-slate-300/80 lg:border-none rounded-3xl md:rounded-b-4xl md:rounded-t-none shadow-md transition-all duration-300 relative text-slate-900 px-2 lg:px-70 py-2 lg:pt-3 ">
//         {/* logo */}
//         <div className="px-4 sm:px-6 py-4 lg:py-5 flex items-center justify-between">
//           {/* Logo Section */}
//           <Link
//             to="/"
//             className="flex items-center space-x-2 cursor-pointer group">
//             <div className="aspect-square w-14 h-14 shadow-3xl border-none border-slate-700 rounded-full p-0.5 bg-slate-100">
//               <img src="../../public/logo.jpeg" alt="" width={100} height={100} className="rounded-full" />
//             </div>

//             <div className="flex flex-col">
//               {/* Option 2 Connected Pill Style */}
//               <div className="flex items-center">
//                 <span className="text-2xl md:text-[29px] font-black font-baloo uppercase bg-transparent text-slate-950 p-0 rounded-l-md shadow-inner leading-0">
//                   Sync
//                 </span>
//                 <motion.span
//                   initial={{ x: -50, opacity: 0 }}
//                   animate={{ x: 0, opacity: 1 }}
//                   transition={{ duration: 0.6, ease: "easeOut" }}
//                   className="text-2xl md:text-[29px] font-black font-baloo uppercase bg-slate-950 text-white px-2.5 py-0  ml-0.5 rounded-md border border-l-0 border-white/20 shadow-md leading-none">
//                   Xel
//                 </motion.span>
//               </div>

//               <span className="text-[10px] font-baloo tracking-widest text-slate-400 -mt-0 uppercase">
//                 UI MATRIX V2.0
//               </span>
//             </div>

//             <span className="inline-block px-3 py-0.5 ml-1 text-[9px] font-extrabold font-baloo text-slate-400 bg-slate-500/15 border border-slate-500/30 rounded-full tracking-wider uppercase shadow-[0_0_8px_rgba(34,211,238,0.2)] animate-pulse">
//               Beta
//             </span>
//           </Link>

//           {/* Desktop Navigation Links */}
//           <div className="hidden lg:flex items-center space-x-5 lg:space-x-6 text-xs lg:text-lg font-baloo text-slate-600/80">
//             {/* Components Dropdown */}
//             <div className="relative group cursor-pointer py-1">
//               <Link
//                 to="/components"
//                 className="hover:text-cyan-600 flex items-center space-x-1 transition-colors">
//                 <span>components()</span>
//               </Link>
//             </div>

//             <Link to="/docs" className="hover:text-cyan-600 transition-colors">
//               docs()
//             </Link>

//             <a
//               href="#features"
//               onClick={(e) => handleNavClick(e, "features")}
//               className="hover:text-cyan-600 transition-colors">
//               features()
//             </a>

//             {/* Solutions Dropdown */}
//             <div className="relative group cursor-pointer py-1">
//               <span className="hover:text-cyan-600 flex items-center space-x-1 transition-colors">
//                 <span>solutions()</span>
//                 <IoIosArrowDown className="w-3 h-3 transition-transform group-hover:rotate-180 text-slate-400" />
//               </span>

//               <div className="absolute top-full left-0 mt-3 w-56 bg-white backdrop-blur-2xl border border-slate-200 rounded-xl p-2 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 font-mono">
//                 <Link
//                   to="/components"
//                   className="block font-baloo px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors">
//                   <div className="text-slate-900 font-bold text-xs ">
//                     Free UI Library
//                   </div>
//                   <div className="text-[10px] text-slate-400 px-2">
//                     Copy-paste components
//                   </div>
//                 </Link>
//                 <a
//                   href="#services"
//                   onClick={(e) => handleNavClick(e, "services")}
//                   className="block font-baloo px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors mt-0.5">
//                   <div className="text-slate-900 font-bold text-xs">
//                     Custom Engineering
//                   </div>
//                   <div className="text-[10px] text-slate-400 px-2">
//                     Hire us for web apps
//                   </div>
//                 </a>
//               </div>
//             </div>

//             <a
//               href="#faq"
//               onClick={(e) => handleNavClick(e, "faq")}
//               className="hover:text-cyan-600 transition-colors">
//               faq()
//             </a>
//           </div>

//           {/* Desktop CTA Buttons */}
//           <div className="hidden lg:flex items-center space-x-3 font-baloo">
//             <a
//               href="#contact-section"
//               onClick={(e) => handleNavClick(e, "contact-section")}>
//               <motion.button
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-6 py-3 bg-white border border-slate-300 text-slate-800 font-semibold text-xs lg:text-base rounded-lg hover:bg-slate-50 transition-all cursor-pointer">
//                 const hire = () =&gt; us();
//               </motion.button>
//             </a>

//             <Link to="/components">
//               <motion.button
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="px-6 py-3 bg-slate-900 text-white font-semibold text-xs rounded-full hover:bg-slate-800 transition-all cursor-pointer shadow-sm hover:scale-105">
//                 get_started()
//               </motion.button>
//             </Link>
//           </div>

//           {/* Mobile Menu Toggle Button */}
//           <div className="lg:hidden flex items-center">
//             <button
//               type="button"
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               className="text-slate-900/70 hover:text-slate-600 p-1 focus:outline-none"
//               aria-label="Toggle Menu">
//               {mobileMenuOpen ? (
//                 <IoClose className="w-7 h-7" />
//               ) : (
//                 <FaBarsStaggered className="w-7 h-7" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu Dropdown */}
//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0, y: 80 }}
//               animate={{ opacity: 1, height: "auto", y: 0 }}
//               exit={{ opacity: 0, height: 0, x: -130 }}
//               transition={{ duration: 0.4, ease: "easeInOut" }}
//               className="mt-2 pt-3 px-4 pb-4 border-none flex flex-col space-y-3 lg:hidden text-center overflow-hidden font-baloo">
//               <Link
//                 to="/components"
//                 onClick={closeMenu}
//                 className="text-slate-700 hover:text-cyan-600 py-2 rounded-lg hover:bg-slate-50 font-medium">
//                 components()
//               </Link>
//               <Link
//                 to="/docs"
//                 onClick={closeMenu}
//                 className="text-slate-700 hover:text-cyan-600 py-2 rounded-lg hover:bg-slate-50">
//                 docs()
//               </Link>
//               <a
//                 href="#features"
//                 onClick={(e) => {
//                   handleNavClick(e, "features");
//                   closeMenu();
//                 }}
//                 className="text-slate-700 hover:text-cyan-600 py-2 rounded-lg hover:bg-slate-50">
//                 features()
//               </a>
//               <a
//                 href="#faq"
//                 onClick={(e) => {
//                   handleNavClick(e, "faq");
//                   closeMenu();
//                 }}
//                 className="text-slate-700 hover:text-cyan-600 py-2 rounded-lg hover:bg-slate-50">
//                 faq()
//               </a>

//               <div className="pt-2 pb-2 flex flex-col gap-1 items-center">
//                 <a
//                   href="#hire"
//                   onClick={(e) => {
//                     handleNavClick(e, "hire");
//                     closeMenu();
//                   }}
//                   className="w-full max-w-xs">
//                   <button className="w-full py-2.5 bg-white border border-slate-300 text-slate-800 font-semibold rounded-lg hover:scale-105 transition-all duration-300">
//                     hire_us()
//                   </button>
//                 </a>

//                 <Link
//                   to="/components"
//                   onClick={closeMenu}
//                   className="w-full max-w-xs">
//                   <button className="w-full py-2.5 bg-slate-900 text-white font-semibold rounded-full shadow-sm  hover:scale-105 transition-all duration-300">
//                     get_started()
//                   </button>
//                 </Link>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </nav>
//     </motion.header>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   HiOutlineBars3,
//   HiOutlineXMark,
//   HiOutlineChevronDown,
//   HiOutlineArrowUpRight,
//   HiOutlineSparkles,
// } from "react-icons/hi2";

// import NavLinks from "./NavLinks";
// import SolutionsDropdown from "./SolutionsDropdown";
// import MobileMenu from "./MobileMenu";
// import ThemeToggle from "./ThemeToggle";

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [solutionsOpen, setSolutionsOpen] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     setMobileOpen(false);
//     setSolutionsOpen(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen]);

//   const handleNavigation = (target) => {
//     setMobileOpen(false);
//     setSolutionsOpen(false);

//     if (target.startsWith("/")) {
//       navigate(target);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//       return;
//     }

//     const sectionId = target.replace("#", "");

//     if (location.pathname !== "/") {
//       navigate("/");
//       setTimeout(() => {
//         document.getElementById(sectionId)?.scrollIntoView({
//           behavior: "smooth",
//           block: "start",
//         });
//       }, 150);
//     } else {
//       document.getElementById(sectionId)?.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   };

//   const navigationItems = [
//     // { label: "Components", path: "/components" },
//     // { label: "UI Packs", path: "/ui-packs" },
//     // { label: "Templates", path: "/templates" },
//     // { label: "Docs", path: "/docs" },
//     { label: "Projects", path: "/projects" },
//     { label: "Services", path: "/services" },
//   ];

//   return (
//     <motion.header
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 lg:px-8 pt-3 ">
//       <nav className="max-w-full lg:mx-40 rounded-2xl border border-slate-200/80 dark:shadow-2xl dark:border-slate-800/60 bg-white/90 dark:bg-slate-700 backdrop-blur-3xl drop-shadow-slate-200 shadow-slate-100/5">
//         <div className="flex items-center justify-between px-4 sm:px-6 py-5">
//           {/* Brand */}
//           <Link
//             to="/"
//             onClick={() => setMobileOpen(false)}
//             className="flex items-center gap-2.5 shrink-0"
//             aria-label="SyncXel Home">
//             <img
//               src="/logo.webp"
//               alt="SyncXel Logo"
//               className="w-11 h-11 p-0.5 rounded-full object-cover border border-slate-600"
//             />

//             <div className="leading-tight">
//               <span className="block text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
//                 SyncXel
//               </span>
//               <span className="block text-[9px] font-mono tracking-[0.18em] text-slate-500 dark:text-slate-400">
//                 UI MATRIX V2.0
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden xl:flex items-center gap-1">
//             {navigationItems.map((item) => (
//               <NavLinks
//                 key={item.path}
//                 item={item}
//                 active={location.pathname === item.path}
//               />
//             ))}

//             <SolutionsDropdown
//               open={solutionsOpen}
//               setOpen={setSolutionsOpen}
//               onNavigate={handleNavigation}
//             />
//           </div>

//           {/* Actions */}
//           <div className="flex items-center gap-2">
//             <ThemeToggle />

//             <button
//               type="button"
//               onClick={() => handleNavigation("#contact-section")}
//               className="hidden md:inline-flex items-center gap-2 rounded-xl bg-slate-950 dark:bg-white px-4 py-2.5 text-xs font-bold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors">
//               Let's Talk
//               <HiOutlineArrowUpRight className="w-4 h-4" />
//             </button>

//             {/* Mobile Menu Button */}
//             <button
//               type="button"
//               onClick={() => setMobileOpen((prev) => !prev)}
//               aria-label={mobileOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileOpen}
//               className="xl:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
//               {mobileOpen ? (
//                 <HiOutlineXMark className="w-5 h-5" />
//               ) : (
//                 <HiOutlineBars3 className="w-5 h-5" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence>
//           {mobileOpen && (
//             <MobileMenu
//               items={navigationItems}
//               onNavigate={handleNavigation}
//               onClose={() => setMobileOpen(false)}
//               currentPath={location.pathname}
//             />
//           )}
//         </AnimatePresence>
//       </nav>
//     </motion.header>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   HiOutlineBars3,
//   HiOutlineXMark,
//   HiOutlineArrowUpRight,
// } from "react-icons/hi2";

// import NavLinks from "./NavLinks";
// import SolutionsDropdown from "./SolutionsDropdown";
// import MobileMenu from "./MobileMenu";
// import ThemeToggle from "./ThemeToggle";

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [solutionsOpen, setSolutionsOpen] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     setMobileOpen(false);
//     setSolutionsOpen(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen]);

//   const handleNavigation = (target) => {
//     setMobileOpen(false);
//     setSolutionsOpen(false);

//     if (target.startsWith("/")) {
//       navigate(target);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//       return;
//     }

//     const sectionId = target.replace("#", "");

//     const scrollToSection = () => {
//       document.getElementById(sectionId)?.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     };

//     if (location.pathname !== "/") {
//       navigate("/");
//       setTimeout(scrollToSection, 150);
//     } else {
//       scrollToSection();
//     }
//   };

//   const navigationItems = [
//     { label: "Projects", path: "/projects" },
//     { label: "Services", path: "/services" },
//   ];

//   return (
//     <motion.header
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5 lg:px-8"
//     >
//       <nav className="mx-auto max-w-full rounded-2xl border border-white/[0.08] bg-[#080f1e]/90 shadow-2xl shadow-black/20 backdrop-blur-3xl lg:mx-40">
//         <div className="flex items-center justify-between px-4 py-4 sm:px-6">
//           {/* Brand */}
//           <Link
//             to="/"
//             onClick={() => setMobileOpen(false)}
//             className="flex shrink-0 items-center gap-2.5"
//             aria-label="SyncXel Home"
//           >
//             <img
//               src="/logo-s.jpg"
//               alt="SyncXel Logo"
//               className="h-11 w-11 rounded-full border border-emerald-400/20 object-cover p-0.5"
//             />

//             <div className="leading-tight">
//               <span className="block text-lg font-extrabold tracking-tight text-white">
//                 SyncXel
//               </span>

//               <span className="block font-mono text-[9px] tracking-[0.18em] text-slate-500">
//                 UI MATRIX V2.0
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden items-center gap-1 xl:flex">
//             {navigationItems.map((item) => (
//               <NavLinks
//                 key={item.path}
//                 item={item}
//                 active={location.pathname === item.path}
//               />
//             ))}

//             <SolutionsDropdown
//               open={solutionsOpen}
//               setOpen={setSolutionsOpen}
//             />
//           </div>

//           {/* Actions */}
//           <div className="flex items-center gap-2">
//             <ThemeToggle />

//             <button
//               type="button"
//               onClick={() => handleNavigation("#contact-section")}
//               className="hidden items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-bold text-[#080f1e] transition-all duration-300 hover:bg-emerald-300 md:inline-flex"
//             >
//               Let's Talk
//               <HiOutlineArrowUpRight className="h-4 w-4" />
//             </button>

//             {/* Mobile Menu Button */}
//             <button
//               type="button"
//               onClick={() => setMobileOpen((prev) => !prev)}
//               aria-label={mobileOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileOpen}
//               className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] text-slate-300 transition-colors hover:border-emerald-400/20 hover:bg-emerald-400/10 hover:text-emerald-400 xl:hidden"
//             >
//               {mobileOpen ? (
//                 <HiOutlineXMark className="h-5 w-5" />
//               ) : (
//                 <HiOutlineBars3 className="h-5 w-5" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         <AnimatePresence>
//           {mobileOpen && (
//             <MobileMenu
//               items={navigationItems}
//               onNavigate={handleNavigation}
//               onClose={() => setMobileOpen(false)}
//               currentPath={location.pathname}
//             />
//           )}
//         </AnimatePresence>
//       </nav>
//     </motion.header>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   HiOutlineBars3,
//   HiOutlineXMark,
//   HiOutlineArrowUpRight,
// } from "react-icons/hi2";

// import NavLinks from "./NavLinks";
// import ComponentsDropdown from "./ComponentsDropdown";
// import MobileMenu from "./MobileMenu";
// import ThemeToggle from "./ThemeToggle";

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [componentsOpen, setComponentsOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     setMobileOpen(false);
//     setComponentsOpen(false);
//   }, [location.pathname]);

//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen]);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 18);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleNavigation = (target) => {
//     setMobileOpen(false);
//     setComponentsOpen(false);

//     if (target.startsWith("/")) {
//       navigate(target);
//       window.scrollTo({ top: 0, behavior: "smooth" });
//       return;
//     }

//     const sectionId = target.replace("#", "");
//     const scrollToSection = () => {
//       document.getElementById(sectionId)?.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     };

//     if (location.pathname !== "/") {
//       navigate("/");
//       setTimeout(scrollToSection, 150);
//     } else {
//       scrollToSection();
//     }
//   };

//   const navigationItems = [
//     { label: "Templates", path: "/templates" },
//     { label: "Services", path: "/services" },
//     { label: "Work", path: "/projects" },
//     { label: "Docs", path: "/docs" },
//   ];

//   return (
//     <motion.header
//       initial={{ opacity: 0, y: -16 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
//       className="fixed inset-x-0 top-0 z-50 px-6 pt-4 sm:px-6 lg:px-10 py-5">
//       <nav
//         className={`relative mx-auto max-w-7xl rounded-2xl border transition-all duration-300 backdrop-blur-2xl ${
//           scrolled
//             ? "border-white/[0.1] bg-[#09090B]/90 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85)]"
//             : "border-white/[0.07] bg-[#09090B]/70 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.6)]"
//         }`}>
//         {/* Subtle 1px Top Specular Emerald Highlight */}
//         <div className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

//         <div className="flex items-center justify-between px-4 py-3 sm:px-5">
//           {/* Brand Identity */}
//           <Link
//             to="/"
//             onClick={() => setMobileOpen(false)}
//             className="group flex shrink-0 items-center gap-2.5"
//             aria-label="Syncxel Studio Home">
//             <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-emerald-500/25 bg-[#121215] p-0.5 transition-colors group-hover:border-emerald-400/50">
//               <img
//                 src="/logo-s.jpg"
//                 alt="Syncxel Studio Logo"
//                 className="h-full w-full rounded-[9px] object-cover"
//               />
//             </div>

//             <div className="flex items-baseline gap-1.5">
//               <span className="font-heading text-base font-bold tracking-tight text-[#FAFAFA]">
//                 Syncxel
//               </span>
//               <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-400">
//                 Studio
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden items-center gap-1 lg:flex">
//             <ComponentsDropdown
//               open={componentsOpen}
//               setOpen={setComponentsOpen}
//               currentPath={location.pathname}
//             />

//             {navigationItems.map((item) => (
//               <NavLinks
//                 key={item.path}
//                 item={item}
//                 active={location.pathname === item.path}
//               />
//             ))}
//           </div>

//           {/* Right Actions */}
//           <div className="flex items-center gap-2.5">
//             <ThemeToggle />

//             <button
//               type="button"
//               onClick={() => handleNavigation("#contact-section")}
//               className="group hidden items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 md:inline-flex">
//               Hire Studio
//               <HiOutlineArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </button>

//             {/* Mobile Menu Trigger */}
//             <button
//               type="button"
//               onClick={() => setMobileOpen((prev) => !prev)}
//               aria-label={mobileOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileOpen}
//               className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121215] text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-400 lg:hidden">
//               {mobileOpen ? (
//                 <HiOutlineXMark className="h-5 w-5" />
//               ) : (
//                 <HiOutlineBars3 className="h-5 w-5" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Drawer */}
//         <AnimatePresence>
//           {mobileOpen && (
//             <MobileMenu
//               items={navigationItems}
//               onNavigate={handleNavigation}
//               onClose={() => setMobileOpen(false)}
//               currentPath={location.pathname}
//             />
//           )}
//         </AnimatePresence>
//       </nav>
//     </motion.header>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineBars3,
  HiOutlineXMark,
  HiOutlineArrowUpRight,
  HiOutlineChevronDown,
  HiOutlineCodeBracket,
  HiOutlineCube,
} from "react-icons/hi2";

const componentItems = [
  {
    title: "Free Components",
    description: "Copy-paste React, Tailwind & Motion UI blocks.",
    path: "/components",
    badge: "FREE",
    icon: HiOutlineCodeBracket,
  },
  {
    title: "Pro UI Packs",
    description: "Commercial multi-section kits & full UI systems.",
    path: "/ui-packs",
    badge: "PRO",
    icon: HiOutlineCube,
  },
];

const mainNavLinks = [
  { label: "Templates", path: "/templates" },
  { label: "Services", path: "/services" },
  { label: "Work", path: "/projects" },
  { label: "Docs", path: "/docs" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [componentsOpen, setComponentsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setComponentsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Tighten glass styling on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isComponentsActive =
    location.pathname === "/components" || location.pathname === "/ui-packs";

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto max-w-7xl rounded-2xl border transition-all duration-300 backdrop-blur-2xl ${
          scrolled
            ? "border-white/[0.3] bg-emerald-500/25 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.9)]"
            : "border-white/[0.2] bg-emerald-800/60 shadow-[0_12px_40px_-15px_rgba(0,0,0,0.85)]"
        }`}>
        {/* Subtle 1px Top Specular Emerald Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
        />

        <div className="flex items-center justify-between px-4 py-6 sm:py-4 sm:px-5">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="group flex shrink-0 items-center gap-2.5 shadow-emerald-400"
            aria-label="Syncxel Studio Home">
            <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-emerald-500/30 bg-[#121216] transition-colors group-hover:border-emerald-400/60 ">
              {!logoError ? (
                <img
                  src="/logo-s.webp"
                  alt="Syncxel Studio"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-heading text-base font-extrabold text-emerald-400">
                  S
                </span>
              )}
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="font-heading text-2xl font-bold tracking-tight text-[#FAFAFA]">
                Syncxel
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                Studio
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 md:flex">
            {/* Components Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setComponentsOpen(true)}
              onMouseLeave={() => setComponentsOpen(false)}>
              <button
                type="button"
                onClick={() => setComponentsOpen((prev) => !prev)}
                aria-expanded={componentsOpen}
                className={`relative flex cursor-pointer items-center gap-1 rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  isComponentsActive || componentsOpen
                    ? "text-[#FAFAFA]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                }`}>
                {isComponentsActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-emerald-500/25 bg-emerald-500/10"
                  />
                )}
                <span>Components</span>
                <HiOutlineChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    componentsOpen ? "rotate-180 text-emerald-400" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {componentsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute left-0 top-full z-50 w-80 pt-3">
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0E]/98 p-2 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                      />

                      {componentItems.map((item) => {
                        const Icon = item.icon;
                        const isItemActive = location.pathname === item.path;

                        return (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setComponentsOpen(false)}
                            className={`group flex items-start gap-3 rounded-xl p-3 transition-colors ${
                              isItemActive
                                ? "bg-emerald-500/10"
                                : "hover:bg-white/[0.04]"
                            }`}>
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-400 group-hover:text-[#050507]">
                              <Icon className="h-4 w-4" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="flex items-center justify-between gap-2">
                                <span className="text-[13px] font-semibold text-[#FAFAFA]">
                                  {item.title}
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider ${
                                    item.badge === "PRO"
                                      ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                                      : "border border-white/10 bg-white/[0.04] text-zinc-400"
                                  }`}>
                                  {item.badge}
                                </span>
                              </span>

                              <span className="mt-1 block text-xs leading-relaxed text-[#A1A1AA]">
                                {item.description}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Standard Links */}
            {mainNavLinks.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path === "/projects" &&
                  location.pathname.startsWith("/projects/"));

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative rounded-xl px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-[#FAFAFA]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}>
                  {isActive && (
                    <motion.span
                      layoutId="navbarActivePill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl border border-emerald-500/25 bg-emerald-500/10"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Action & Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/contact"
              className="group hidden items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-bold text-[#050507] shadow-[0_0_25px_-5px_rgba(52,211,153,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 sm:inline-flex">
              <span>Hire Studio</span>
              <HiOutlineArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121216] text-zinc-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-400 md:hidden">
              {mobileOpen ? (
                <HiOutlineXMark className="h-5 w-5" />
              ) : (
                <HiOutlineBars3 className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="overflow-hidden border-t border-white/[0.08] bg-[#09090B]/98 md:hidden">
              <div className="space-y-1.5 p-4">
                <p className="px-3 pb-1 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Components
                </p>

                {componentItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                          : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                      }`}>
                      <span>{item.title}</span>
                      <span
                        className={`font-mono text-[10px] font-semibold ${
                          item.badge === "PRO"
                            ? "text-emerald-400"
                            : "text-zinc-500"
                        }`}>
                        {item.badge}
                      </span>
                    </Link>
                  );
                })}

                <div className="my-2 border-t border-white/[0.07] pt-2">
                  <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Studio
                  </p>

                  {mainNavLinks.map((item) => {
                    const isActive =
                      location.pathname === item.path ||
                      (item.path === "/projects" &&
                        location.pathname.startsWith("/projects/"));

                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                            : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                        }`}>
                        {item.label}
                      </Link>
                    );
                  })}
                </div>

                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-bold text-[#050507] transition-colors hover:bg-emerald-300">
                  <span>Hire Studio</span>
                  <HiOutlineArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
