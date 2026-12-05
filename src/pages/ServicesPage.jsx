// import React from "react";
// import SEO from "../components/common/SEO";

// import ServicesHeader from "../components/pages/services/ServicesHeader";
// import CoreServices from "../components/pages/services/CoreServices";
// import WhatWeBuild from "../components/pages/services/WhatWeBuild";
// import ServicesProcess from "../components/pages/services/ServicesProcess";
// import ServicesTechStack from "../components/pages/services/ServicesTechStack";
// import WhySyncXel from "../components/pages/services/WhySyncXel";
// import ServicesFAQ from "../components/pages/services/ServicesFAQ";
// import ServicesCTA from "../components/pages/services/ServicesCTA";

// export default function ServicesPage() {
//   return (
//     <>
//       <SEO
//         title="Web Design & Development Services | SyncXel"
//         description="Explore SyncXel web design and development services, including modern website interfaces, responsive layouts and custom frontend solutions."
//         path="/services"
//       />

//       <main className="min-h-screen overflow-hidden dark:bg-slate-900">
//         <ServicesHeader />
//         <CoreServices />
//         <WhatWeBuild />
//         <ServicesProcess />
//         <ServicesTechStack />
//         <WhySyncXel />
//         <ServicesFAQ />
//         <ServicesCTA />
//       </main>
//     </>
//   );
// }

import React from "react";
import SEO from "../components/common/SEO";

import ServicesHeader from "../components/pages/services/ServicesHeader";
import EngagementOptions from "../components/pages/services/EngagementOptions";
import TargetNiches from "../components/pages/services/TargetNiches";
import SprintTimeline from "../components/pages/services/SprintTimeline";
import ServicesFAQ from "../components/pages/services/ServicesFAQ";

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Custom Web Design & Engineering Services | Syncxel Studio"
        description="Explore Syncxel Studio web design and engineering services, including custom brand websites, SaaS web apps, design systems, and high-conversion landing page sprints."
        path="/services"
      />

      <main className="min-h-screen w-full bg-[#E4E2DF] text-[#1A1A1A]">
        <ServicesHeader />
        <EngagementOptions />
        <TargetNiches />
        <SprintTimeline />
        <ServicesFAQ />
      </main>
    </>
  );
}
