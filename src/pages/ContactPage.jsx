import React from "react";
import SEO from "../components/common/SEO";
import ContactSection from "../components/home/contact/ContactSection";
import TeamSection from "../components/home/team/TeamSection";

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Start a Project & Contact | Syncxel Studio"
        description="Get in touch with Syncxel Studio to discuss custom website design, React web applications, UI systems, and frontend engineering."
        path="/contact"
      />

      <main className="min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
        <ContactSection />
        <TeamSection />
      </main>
    </>
  );
}