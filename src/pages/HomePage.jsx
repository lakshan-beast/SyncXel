// import React from "react";

// import HeroSection from "../components/home/hero/Hero";
// // import ComponentsPreview from "../components/home/sections/ComponentsPreview";
// // import DocsPreview from "../components/home/docs-preview/DocsPreviewSection";
// import FeaturesSection from "../components/home/features/FeaturesSection";
// import TeamSection from "../components/home/team/TeamSection";
// import ServicesSection from "../components/home/services/ServicesSection";
// import WorkflowSection from "../components/home/workflow/WorkflowSection";
// import ContactSection from "../components/home/contact/ContactSection";
// import FaqSection from "../components/home/faqs/FAQsSection";
// import Footer from "../components/layout/footer/Footer";

// import TechStack from "../components/home/hero/TechStack";

// import SEO from "../components/common/SEO";

// export default function Home() {
//   return (
//     <>
//       <SEO
//         title="SyncXel - Premium UI Components & Website Templates"
//         description="Explore modern UI components, premium UI packs and website templates designed to help developers build beautiful websites faster."
//         path="/"
//       />

//       <HeroSection />
//       <TechStack />
//       {/* <ComponentsPreview /> */}
//       {/* <DocsPreview /> */}
//       <FeaturesSection />
//       <ServicesSection />
//       <WorkflowSection />
//       <ContactSection />
//       <TeamSection />
//       <FaqSection />
//       <Footer />
//     </>
//   );
// }

import React from "react";
import SEO from "../components/common/SEO";

import HeroSection from "../components/home/hero/Hero";
import DeveloperHub from "../components/home/developerhub/DeveloperHub";
import AgencyHub from "../components/home/agencyhub/AgencyHub";
import WhySyncxel from "../components/home/why/WhySyncxel";

import Footer from "../components/layout/footer/Footer";

import TechStack from "../components/home/hero/TechStack";

export default function HomePage() {
  return (
    <>
      <SEO
        title="Syncxel Studio — React UI Components, Templates & Custom Web Design"
        description="Build faster and launch better with Syncxel Studio. Explore free & pro React UI components, templates, and bespoke web engineering for ambitious brands."
        path="/"
      />

      <main className="min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
        <HeroSection />
        <TechStack />
        <DeveloperHub />
        <AgencyHub />
        <WhySyncxel />
        <Footer />
      </main>
    </>
  );
}
