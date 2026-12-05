// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import Navbar from "./components/NavBar";
// import Footer from "./components/Footer";

// import HeroSection from "./components/Hero";
// import ComponentsPreview from "./components/ComponentsPreview";
// import DocsPreview from "./components/DocsPreview";
// import FeaturesSection from "./components/WhyChoose";
// import TeamSection from "./components/TeamSection";
// import ServicesSection from "./components/Services";
// import WorkflowSection from "./components/WorkflowSection";
// import ContactSection from "./components/ContactSection";
// import FaqSection from "./components/FAQSection";

// import AllComponents from "./pages/AllComponentspPage";
// import AllDocumentation from "./pages/AllDocumentationPage";
// import Legal from "./pages/LegelPage";

// import ScrollToTop from "./components/ScrollTop";

// export default function App() {
//   return (
//     <Router>
//       {/* 3. Main Content Wrapper */}
//       <div className="relative z-10 flex flex-col min-h-screen justify-between">
//         <Navbar />

//         {/* 🌟 Optimized Responsive Padding-Top */}
//         <main className="pt-5.5 sm:pt-30.5 md:pt-0 lg:pt-10.5 xl:pt-12 grow">
//           <Routes>
//             {/* 1. HOME PAGE ROUTE (/) */}
//             <Route
//               path="/"
//               element={
//                 <>
//                   <HeroSection />
//                   <ComponentsPreview />
//                   <DocsPreview />
//                   <FeaturesSection />
//                   <TeamSection />
//                   <ServicesSection />
//                   <WorkflowSection />
//                   <ContactSection />
//                   <FaqSection />
//                   <Footer />
//                 </>
//               }
//             />

//             {/* 2. ALL COMPONENTS PAGE ROUTE (/components) */}
//             <Route
//               path="/components"
//               element={
//                 <>
//                   <AllComponents />
//                 </>
//               }
//             />

//             {/* 3. DOCUMENTATION ROUTE (/docs) */}
//             <Route
//               path="/docs"
//               element={
//                 <>
//                   <AllDocumentation />
//                 </>
//               }
//             />

//             {/* 4. LEGAL ROUTE (/legal) */}
//             <Route
//               path="/legal"
//               element={
//                 <>
//                   <Legal />
//                 </>
//               }
//             />
//           </Routes>
//         </main>

//         <ScrollToTop />
//       </div>
//     </Router>
//   );
// }

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useEffect } from "react";

// import Navbar from "./components/layout/navbar/NavBar";
// import ScrollToTop from "./components/common/ScrollTop";

// import Home from "./pages/HomePage";
// import AllComponents from "./pages/ComponentsPage";
// import AllDocumentation from "./pages/DocsPage";
// import AllTemplates from "./pages/AllTemplatesPage";
// import AllUI from "./pages/AllUIPage";
// import Legal from "./pages/LegalPage";
// import Services from "./pages/ServicesPage";

// import ProjectsPage from "./pages/ProjectsPage";
// import CaseStudyPage from "./components/pages/projects/CaseStudyPage";

// export default function App() {
//   useEffect(() => {
//     if (!location.hash) return;

//     const sectionId = location.hash.substring(1);

//     const frame = requestAnimationFrame(() => {
//       document.getElementById(sectionId)?.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     });

//     return () => cancelAnimationFrame(frame);
//   }, [location.pathname, location.hash]);

//   return (
//     <Router>
//       <div className="relative z-10 flex min-h-screen flex-col">
//         <Navbar />

//         <main className="grow pt-0">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/components" element={<AllComponents />} />
//             <Route path="/docs" element={<AllDocumentation />} />
//             <Route path="/templates" element={<AllTemplates />} />
//             <Route path="/ui-packs" element={<AllUI />} />
//             <Route path="/legal" element={<Legal />} />
//             <Route path="/services" element={<Services />} />

//             <Route path="/projects" element={<ProjectsPage />} />
//             <Route path="/projects/:projectId" element={<CaseStudyPage />} />
//           </Routes>
//         </main>

//         <ScrollToTop />
//       </div>
//     </Router>
//   );
// }

// import React, { Suspense, lazy, useEffect } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useLocation,
// } from "react-router-dom";

// import Navbar from "./components/layout/navbar/NavBar";
// import ScrollToTop from "./components/common/ScrollTop";

// // Lazy-loaded pages
// const Home = lazy(() => import("./pages/HomePage"));
// const AllComponents = lazy(() => import("./pages/ComponentsPage"));
// const Contact = lazy(() => import("./pages/ContactPage"));
// const AllDocumentation = lazy(() => import("./pages/DocsPage"));
// const AllTemplates = lazy(() => import("./pages/AllTemplatesPage"));
// const AllUI = lazy(() => import("./pages/AllUIPage"));
// const Legal = lazy(() => import("./pages/LegalPage"));
// const Services = lazy(() => import("./pages/ServicesPage"));

// const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
// const CaseStudyPage = lazy(
//   () => import("./components/pages/projects/CaseStudyDrawer"),
// );

// import GeometricSquareLoader from "./components/common/GeometricSquareLoader";

// function AppLayout() {
//   const location = useLocation();

//   // Handle URL hash scrolling
//   useEffect(() => {
//     if (!location.hash) return;

//     const sectionId = location.hash.substring(1);

//     const frame = requestAnimationFrame(() => {
//       document.getElementById(sectionId)?.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     });

//     return () => cancelAnimationFrame(frame);
//   }, [location.pathname, location.hash]);

//   return (
//     <div className="relative z-10 flex min-h-screen flex-col">
//       <Navbar />

//       <main className="grow pt-0">
//         <Suspense
//           fallback={
//             <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-white dark:bg-slate-950">
//               <GeometricSquareLoader />
//             </div>
//           }>
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/components" element={<AllComponents />} />
//             <Route path="/docs" element={<AllDocumentation />} />
//             <Route path="/templates" element={<AllTemplates />} />
//             <Route path="/ui-packs" element={<AllUI />} />
//             <Route path="/legal" element={<Legal />} />
//             <Route path="/services" element={<Services />} />
//             <Route path="/contact" element={<Contact />} />

//             <Route path="/projects" element={<ProjectsPage />} />
//             <Route path="/projects/:projectId" element={<CaseStudyPage />} />
//           </Routes>
//         </Suspense>
//       </main>

//       <ScrollToTop />
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <Router>
//       <AppLayout />
//     </Router>
//   );
// }






import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/layout/navbar/NavBar";
// import Footer from "./components/layout/footer/Footer";
import ScrollToTop from "./components/common/ScrollTop";
import PageSkeletonLoader from "./components/common/PageSkeletonLoader";
import ConnectionLostGuard from "./components/common/ConnectionLostGuard";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/HomePage"));
const AllComponents = lazy(() => import("./pages/ComponentsPage"));
const Contact = lazy(() => import("./pages/ContactPage"));
const AllDocumentation = lazy(() => import("./pages/DocsPage"));
const AllTemplates = lazy(() => import("./pages/AllTemplatesPage"));
const AllUI = lazy(() => import("./pages/AllUIPage"));
const Legal = lazy(() => import("./pages/LegalPage"));
const Services = lazy(() => import("./pages/ServicesPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function AppLayout() {
  const location = useLocation();

  // Handle URL hash scrolling
  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.substring(1);

    const frame = requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <div className="relative z-10 flex min-h-screen flex-col bg-[#E4E2DF] text-[#1A1A1A]">
      {/* Real-time Offline / Connection Lost Monitor */}
      <ConnectionLostGuard />

      {/* Top Architectural Navigation */}
      <Navbar />

      {/* Main Route Viewport with Facebook-Style Skeleton Fallback */}
      <main className="grow pt-0">
        <Suspense fallback={<PageSkeletonLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/components" element={<AllComponents />} />
            <Route path="/docs" element={<AllDocumentation />} />
            <Route path="/templates" element={<AllTemplates />} />
            <Route path="/ui-packs" element={<AllUI />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route
              path="/projects/:projectId"
              element={<Navigate to="/projects" replace />}
            />

            {/* 404 Catch-All Route */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      {/* Architectural Studio Footer */}
      {/* <Footer /> */}

      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

















// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   FiMenu,
//   FiX,
//   FiCode,
//   FiSmartphone,
//   FiFeather,
//   FiSend,
//   FiArrowRight,
//   FiCheck,
//   FiMail,
//   FiMessageCircle,
// } from "react-icons/fi";

// const nav = ["Services", "Work", "Process", "Contact"];

// const services = [
//   {
//     icon: FiCode,
//     title: "Web Development",
//     text: "Fast, modern websites built with React.",
//   },
//   {
//     icon: FiSmartphone,
//     title: "Mobile Apps",
//     text: "Smooth apps for iOS and Android.",
//   },
//   {
//     icon: FiFeather,
//     title: "UI/UX Design",
//     text: "Clean interfaces people understand.",
//   },
//   {
//     icon: FiSend,
//     title: "Launch & Support",
//     text: "Deploy, monitor and grow with you.",
//   },
// ];

// const work = [
//   {
//     title: "Fintech Dashboard",
//     tag: "Web App",
//     grad: "from-blue-500 to-indigo-600",
//   },
//   {
//     title: "Food Delivery App",
//     tag: "Mobile",
//     grad: "from-amber-400 to-orange-600",
//   },
//   {
//     title: "Travel Booking",
//     tag: "Website",
//     grad: "from-emerald-400 to-teal-600",
//   },
// ];

// const steps = [
//   ["01", "Discuss", "We learn your goals and users."],
//   ["02", "Design", "Wireframes and visual design."],
//   ["03", "Build", "Clean, tested code."],
//   ["04", "Launch", "Go live and keep improving."],
// ];

// const fade = {
//   initial: { opacity: 0, y: 24 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.1 },
//   transition: { duration: 0.5 },
// };

// function Heading({ label, title, text }) {
//   return (
//     <motion.div {...fade} className="mb-10 max-w-2xl">
//       <span className="inline-block rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-semibold tracking-widest text-blue-300">
//         {label}
//       </span>
//       <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
//         {title}
//       </h2>
//       {text && (
//         <p className="mt-3 text-base text-slate-300 md:text-lg">{text}</p>
//       )}
//     </motion.div>
//   );
// }

// function Header() {
//   const [open, setOpen] = useState(false);
//   return (
//     <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B1020]/80 backdrop-blur-xl">
//       <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
//         <a
//           href="#"
//           className="text-xl font-extrabold tracking-tight text-white">
//           SYNC<span className="text-yellow-400">XEL</span>
//         </a>
//         <nav className="hidden gap-8 md:flex">
//           {nav.map((n) => (
//             <a
//               key={n}
//               href={`#${n.toLowerCase()}`}
//               className="text-sm text-slate-300 transition hover:text-white">
//               {n}
//             </a>
//           ))}
//         </nav>
//         <a
//           href="#contact"
//           className="hidden rounded-full bg-yellow-400 px-5 py-2 text-sm font-semibold text-black md:block">
//           Get a Quote
//         </a>
//         <button
//           onClick={() => setOpen(!open)}
//           className="text-white md:hidden"
//           aria-label="Menu">
//           {open ? <FiX size={24} /> : <FiMenu size={24} />}
//         </button>
//       </div>
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             className="overflow-hidden border-t border-white/10 bg-[#0B1020] md:hidden">
//             <div className="flex flex-col gap-1 p-5">
//               {nav.map((n) => (
//                 <a
//                   key={n}
//                   href={`#${n.toLowerCase()}`}
//                   onClick={() => setOpen(false)}
//                   className="rounded-lg px-3 py-3 text-lg text-slate-200 active:bg-white/5">
//                   {n}
//                 </a>
//               ))}
//               <a
//                 href="#contact"
//                 onClick={() => setOpen(false)}
//                 className="mt-3 rounded-xl bg-yellow-400 py-3 text-center font-semibold text-black">
//                 Get a Quote
//               </a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

// function Hero() {
//   return (
//     <section className="relative flex min-h-svh items-center overflow-hidden bg-[#0B1020] px-5 pt-24 pb-16 md:px-8">
//       <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-blue-600/30 blur-[120px]" />
//       <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-yellow-400/10 blur-[120px]" />
//       <div className="relative mx-auto w-full max-w-6xl">
//         <motion.span
//           {...fade}
//           className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-slate-200">
//           <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />{" "}
//           Available for new projects
//         </motion.span>
//         <motion.h1
//           {...fade}
//           className="mt-6 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl md:text-7xl">
//           Build Better <br />
//           <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">
//             Digital Experiences
//           </span>
//         </motion.h1>
//         <motion.p
//           {...fade}
//           className="mt-6 max-w-xl text-base text-slate-300 md:text-lg">
//           We design and build fast websites and apps that your customers love to
//           use.
//         </motion.p>
//         <motion.div {...fade} className="mt-8 flex flex-col gap-3 sm:flex-row">
//           <a
//             href="#contact"
//             className="group inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-7 py-3.5 font-semibold text-black">
//             Get a Quote{" "}
//             <FiArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
//           </a>
//           <a
//             href="#work"
//             className="rounded-xl border border-white/20 px-7 py-3.5 text-center text-white hover:bg-white/5">
//             View Work
//           </a>
//         </motion.div>
//         <motion.div
//           {...fade}
//           className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
//           {[
//             ["50+", "Projects"],
//             ["30+", "Clients"],
//             ["5★", "Rating"],
//           ].map(([n, l]) => (
//             <div key={l}>
//               <p className="text-2xl font-bold text-white">{n}</p>
//               <p className="text-xs text-slate-400">{l}</p>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

// function Services() {
//   return (
//     <section id="services" className="bg-[#0F1630] py-16 md:py-24">
//       <div className="mx-auto max-w-6xl px-5 md:px-8">
//         <Heading
//           label="SERVICES"
//           title="What we do"
//           text="Everything you need to go from idea to launch."
//         />
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {services.map((s, i) => (
//             <motion.div
//               key={s.title}
//               {...fade}
//               transition={{ duration: 0.5, delay: i * 0.08 }}
//               className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-blue-400/40">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
//                 <s.icon className="h-5 w-5" />
//               </div>
//               <h3 className="mt-5 text-lg font-semibold text-white">
//                 {s.title}
//               </h3>
//               <p className="mt-2 text-sm text-slate-300">{s.text}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Work() {
//   return (
//     <section id="work" className="bg-[#0B1020] py-16 md:py-24">
//       <div className="mx-auto max-w-6xl px-5 md:px-8">
//         <Heading label="OUR WORK" title="Recent projects" />
//         <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
//           {work.map((w) => (
//             <div
//               key={w.title}
//               className="w-[80%] shrink-0 snap-center md:w-auto">
//               <div
//                 className={`flex h-56 items-end rounded-2xl bg-gradient-to-br ${w.grad} p-5`}>
//                 <span className="rounded-full bg-black/30 px-3 py-1 text-xs text-white backdrop-blur">
//                   {w.tag}
//                 </span>
//               </div>
//               <h3 className="mt-4 text-lg font-semibold text-white">
//                 {w.title}
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Process() {
//   return (
//     <section id="process" className="bg-[#0F1630] py-16 md:py-24">
//       <div className="mx-auto max-w-6xl px-5 md:px-8">
//         <Heading label="PROCESS" title="How we work" />
//         <div className="grid gap-4 md:grid-cols-4">
//           {steps.map(([n, t, d]) => (
//             <motion.div
//               key={n}
//               {...fade}
//               className="rounded-2xl border border-white/10 p-6">
//               <span className="text-3xl font-extrabold text-yellow-400">
//                 {n}
//               </span>
//               <h3 className="mt-3 text-lg font-semibold text-white">{t}</h3>
//               <p className="mt-1 text-sm text-slate-300">{d}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Contact() {
//   const field =
//     "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-400 outline-none focus:border-yellow-400";
//   return (
//     <section id="contact" className="bg-[#0B1020] py-16 md:py-24">
//       <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
//         <div>
//           <Heading
//             label="CONTACT"
//             title="Let's build something great"
//             text="Tell us about your project. We reply within 24 hours."
//           />
//           <ul className="space-y-3 text-slate-200">
//             {["Free consultation", "Clear pricing", "Fast delivery"].map(
//               (t) => (
//                 <li key={t} className="flex items-center gap-3">
//                   <FiCheck className="h-5 w-5 text-emerald-400" />
//                   {t}
//                 </li>
//               ),
//             )}
//           </ul>
//           <div className="mt-6 flex gap-3">
//             <a
//               href="mailto:hello@syncxel.com"
//               className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm text-white">
//               <FiMail className="h-4 w-4" />
//               Email
//             </a>
//             <a
//               href="https://wa.me/"
//               className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm text-white">
//               <FiMessageCircle />
//               WhatsApp
//             </a>
//           </div>
//         </div>
//         <form className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
//           <input className={field} placeholder="Your name" />
//           <input className={field} placeholder="Email" type="email" />
//           <textarea
//             className={field}
//             rows={4}
//             placeholder="Tell us about your project"
//           />
//           <button className="w-full rounded-xl bg-yellow-400 py-3.5 font-semibold text-black">
//             Send message
//           </button>
//         </form>
//       </div>
//     </section>
//   );
// }

// function Footer() {
//   return (
//     <footer className="overflow-hidden border-t border-white/10 bg-[#080C1A] pt-10">
//       <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 text-sm text-slate-400 md:flex-row md:px-8">
//         <p>© 2026 Syncxel. All rights reserved.</p>
//         <p>hello@syncxel.com</p>
//       </div>
//       <p className="mt-6 select-none text-center text-[20vw] font-extrabold leading-none tracking-tight text-white/[0.06] md:text-[14rem]">
//         SYNCXEL
//       </p>
//     </footer>
//   );
// }

// export default function App() {
//   return (
//     <div className="scroll-smooth font-sans">
//       <Header />
//       <main className="pb-20 md:pb-0">
//         <Hero />
//         <Services />
//         <Work />
//         <Process />
//         <Contact />
//       </main>
//       <Footer />
//       <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0B1020]/95 p-3 backdrop-blur md:hidden">
//         <a
//           href="#contact"
//           className="block rounded-xl bg-yellow-400 py-3 text-center font-semibold text-black">
//           Get a Quote
//         </a>
//       </div>
//     </div>
//   );
// }
