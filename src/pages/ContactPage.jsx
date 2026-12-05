import React from "react";
import SEO from "../components/common/SEO";

import ContactHeader from "../components/pages/contact/ContactHeader";
import DirectChannels from "../components/pages/contact/DirectChannels";
import ProjectBriefForm from "../components/pages/contact/ProjectBriefForm";
import FounderSection from "../components/pages/contact/FounderSection";

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Start a Project & Contact | Syncxel Studio"
        description="Get in touch with Syncxel Studio to discuss custom website design, React web applications, UI systems, and frontend engineering."
        path="/contact"
      />

      <main className="min-h-screen w-full bg-[#E4E2DF] text-[#1A1A1A]">
        <ContactHeader />

        {/* Main Split Grid: Smart Brief Form (Left) + 1-Tap Zero-Typing Channels (Right) */}
        <section className="max-w-[1440px] mx-auto py-14 sm:py-20 px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <ProjectBriefForm />
            </div>
            <div className="lg:col-span-5">
              <DirectChannels />
            </div>
          </div>
        </section>

        {/* Founder Profile + LinkedIn Recommendations + Commented Future Team */}
        <FounderSection />
      </main>
    </>
  );
}
