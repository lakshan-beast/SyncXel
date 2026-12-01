// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   HiOutlineShieldCheck,
//   HiOutlineDocumentText,
//   HiOutlineCreditCard,
// } from "react-icons/hi2";

// import LegalHeader from "../components/layout/legel/LegelHeader";
// import LegalTabs from "../components/layout/legel/LegelTabs";
// import LegalContent from "../components/layout/legel/LegelContent";
// import LegalFooter from "../components/layout/legel/LegelFooter";

// const defaultTabList = [
//   { id: "privacy", label: "Privacy Policy", icon: HiOutlineShieldCheck },
//   { id: "terms", label: "Terms of Service", icon: HiOutlineDocumentText },
//   { id: "refund", label: "Refund Policy", icon: HiOutlineCreditCard },
// ];

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15,
//       delayChildren: 0.1,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.6,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   },
// };

// export default function LegalPage({ tabList = defaultTabList }) {
//   const [activeTab, setActiveTab] = useState("privacy");
//   const [isMobileTabOpen, setIsMobileTabOpen] = useState(false);

//   const activeTabObj =
//     tabList.find((tab) => tab.id === activeTab) || tabList[0];

//   return (
//     <div className="min-h-screen text-white bg-slate-950 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mt-20 lg:mt-12">
//       <motion.div
//         className="max-w-7xl mx-auto space-y-3 relative z-10"
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible">
//         <LegalHeader itemVariants={itemVariants} />

//         <LegalTabs
//           tabList={tabList}
//           activeTab={activeTab}
//           setActiveTab={setActiveTab}
//           activeTabObj={activeTabObj}
//           isMobileTabOpen={isMobileTabOpen}
//           setIsMobileTabOpen={setIsMobileTabOpen}
//           itemVariants={itemVariants}
//         />

//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           variants={itemVariants}
//           className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8 relative overflow-hidden text-slate-700">
//           <LegalContent activeTab={activeTab} />
//           <LegalFooter />
//         </motion.div>
//       </motion.div>
//     </div>
//   );
// }

// import React, { useState } from "react";
// import SEO from "../components/common/SEO";
// import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// // import LegalHeader from "./components/LegalHeader";
// // import LegalNavigation from "./components/LegalNavigation";
// // import LegalFooter from "./components/LegalFooter";

// import LegalHeader from "../components/layout/legel/LegelHeader";
// import LegalFooter from "../components/layout/legel/LegelFooter";
// import LegalNavigation from "../components/layout/legel/LegalNavigation";

// import PrivacyPolicy from "../components/layout/legel/sections/PrivacyPolicy";
// import TermsOfService from "../components/layout/legel/sections/TermsOfServices";
// import RefundPolicy from "../components/layout/legel/sections/RefundPolicy";

// const legalSections = {
//   privacy: PrivacyPolicy,
//   terms: TermsOfService,
//   refunds: RefundPolicy,
// };

// export default function LegalPage() {
//   const [activeSection, setActiveSection] = useState("privacy");
//   const shouldReduceMotion = useReducedMotion();

//   const ActivePolicy = legalSections[activeSection];

//   return (
//     <>
//       <SEO
//         title="Legal Information & Policies | SyncXel"
//         description="Read SyncXel's terms of service, privacy policy, product policies and other important legal information."
//         path="/legal"
//       />

//       <main className="relative overflow-hidden bg-white py-20 dark:bg-slate-950 mt-10">
//         {/* Background decoration */}
//         <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
//         <div className="pointer-events-none absolute bottom-20 -left-40 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />

//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <LegalHeader />

//           <div className="mt-14">
//             <LegalNavigation
//               activeSection={activeSection}
//               onSectionChange={setActiveSection}
//             />
//           </div>

//           <div className="mt-8">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={activeSection}
//                 initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
//                 transition={{ duration: 0.35 }}>
//                 <ActivePolicy />
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <LegalFooter />
//         </div>
//       </main>
//     </>
//   );
// }

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SEO from "../components/common/SEO";

import LegalHeader from "../components/layout/legel/LegelHeader";
import LegalFooter from "../components/layout/legel/LegelFooter";
import LegalNavigation from "../components/layout/legel/LegalNavigation";

import PrivacyPolicy from "../components/layout/legel/sections/PrivacyPolicy";
import TermsOfService from "../components/layout/legel/sections/TermsOfServices";
import RefundPolicy from "../components/layout/legel/sections/RefundPolicy";

const legalSections = {
  privacy: PrivacyPolicy,
  terms: TermsOfService,
  refunds: RefundPolicy,
};

export default function LegalPage() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("privacy");
  const shouldReduceMotion = useReducedMotion();

  // Sync active tab with URL hash (e.g. /legal#privacy, /legal#terms, /legal#license, /legal#refunds)
  useEffect(() => {
    const hash = location.hash.replace("#", "").toLowerCase();
    if (hash === "terms" || hash === "license") {
      setActiveSection("terms");
    } else if (hash === "refunds" || hash === "refund") {
      setActiveSection("refunds");
    } else if (hash === "privacy") {
      setActiveSection("privacy");
    }
  }, [location.hash]);

  const handleSectionChange = (sectionId) => {
    setActiveSection(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  const ActivePolicy = legalSections[activeSection] || PrivacyPolicy;

  return (
    <>
      <SEO
        title="Legal Information & Policies | Syncxel Studio"
        description="Read Syncxel Studio's privacy policy, terms of service, product usage license, and refund policy."
        path="/legal"
      />

      <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] pb-24 pt-36 text-[#FAFAFA] sm:pt-44">
        {/* Architectural 64px Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_50%,transparent_100%)]"
        />

        {/* Top Emerald Studio Aurora Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.14] blur-[130px]"
        />

        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <LegalHeader />

          <div className="mt-12">
            <LegalNavigation
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
            />
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: "easeOut" }}>
                <ActivePolicy />
              </motion.div>
            </AnimatePresence>
          </div>

          <LegalFooter />
        </div>
      </main>
    </>
  );
}
