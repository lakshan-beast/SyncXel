export const STUDIO_CONFIG = {
  name: "Syncxel Studio",
  founder: "Lakshan Sandeepa",
  role: "Founder & Lead Engineer",
  whatsappNumber: "94707046840",
  telegramNumber: "94707046840",
  email: "syncxelofficial@gmail.com",
  location: "Kandy, Sri Lanka",
  responsePromise: "Fast WhatsApp & Email Response",
};

export const getWhatsAppLink = (message) => {
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

export const getTelegramLink = (message) => {
  return `https://wa.me/${STUDIO_CONFIG.telegramNumber}?text=${encodeURIComponent(message)}`;
};

// Client Engagement Options (Prices නැතුව — Client Idea First + Live Demos + Visual Concepts)
export const ENGAGEMENT_OPTIONS = [
  {
    id: "option-01",
    step: "OPTION 01",
    badge: "Most Recommended",
    title: "Custom Build From Your Vision",
    timeline: "7–14 Days Delivery",
    description:
      "Have a specific brand identity, color palette, or reference website in mind? We engineer a 100% custom React & Tailwind storefront or portfolio tailored strictly to your idea.",
    highlights: [
      "Tailored to your brand colors, fonts & layout ideas",
      "Mobile-first responsive UI with smooth animations",
      "Direct WhatsApp order flow or custom inquiry forms",
      "14–30 days free post-launch bug-fix support",
    ],
    ctaText: "Discuss Your Idea",
    whatsappMsg:
      "Hi Syncxel Studio! I have a custom website idea and would like to discuss a project.",
  },
  {
    id: "option-02",
    step: "OPTION 02",
    badge: "Test Live Demos",
    title: "Customize a Launch-Ready Demo",
    timeline: "5–10 Days Delivery",
    description:
      "Not sure where to start? Explore our live working storefronts—test the cart, color variants, and WhatsApp checkout on your phone—and we will rebrand it for your business.",
    highlights: [
      "LS Fashion — Clothing & Boutique Storefront Demo",
      "Vesper Fragrance — D2C Luxury Product Store Demo",
      "Portfolio & Service Inquiry — Personal Brand Demo",
      "Admin dashboard setup for easy product updates",
    ],
    ctaText: "Explore Live Demos",
    route: "/projects",
  },
  {
    id: "option-03",
    step: "OPTION 03",
    badge: "Visual Concepts",
    title: "Pick From UI Design Concepts",
    timeline: "7–12 Days Delivery",
    description:
      "Browse our curated visual design mockups across fashion, retail, and service niches. Pick the exact aesthetic you love, and we will turn that concept into a live site.",
    highlights: [
      "Multiple layout styles ready to preview visually",
      "Fast turnaround without lengthy wireframe delays",
      "SEO-ready structure & fast Vercel deployment",
      "Full handover with tutorial video guide",
    ],
    ctaText: "Browse Concepts",
    route: "/projects",
  },
];

// Real-World Legal Policies & Terms (Checklist එකෙන් තහවුරු කරගත් කරුණු 6 + Licenses)
export const LEGAL_POLICIES = {
  terms: [
    {
      title: "1. 50% Advance & Project Handover Policy",
      content:
        "All custom web development projects require a 50% advance payment to initiate work. Once the staging site is reviewed and approved, the remaining 50% balance is due prior to final domain connection, repository transfer, or admin credential handover.",
    },
    {
      title: "2. Revision Limits & Scope Management",
      content:
        "Each project includes up to 2 structured revision rounds during the staging phase. Additional pages, major layout overhauls, or new features requested outside the originally agreed scope will be quoted separately with an updated timeline.",
    },
    {
      title: "3. Client Content & Asset Timelines",
      content:
        "Estimated delivery timelines (such as 7–14 days) depend on timely submission of brand logos, product photos, pricing, and text content from the client. Delays in providing required assets will shift the launch date accordingly.",
    },
    {
      title: "4. Third-Party Costs (Domains, Hosting & APIs)",
      content:
        "Studio development fees cover design and engineering only. Custom domain registrations (.com / .lk), third-party hosting upgrades, paid APIs, or database plan upgrades are billed separately under the client's own accounts.",
    },
    {
      title: "5. Inactive Project & Reactivation Policy",
      content:
        "If a client becomes unresponsive or pauses feedback/content delivery for more than 14–21 days mid-project, Syncxel Studio reserves the right to place the project on hold and apply a reactivation fee to resume scheduling.",
    },
    {
      title: "6. Portfolio Showcase Rights & Post-Launch Support",
      content:
        "Every completed custom website includes 14–30 days of free bug-fix support for technical issues caused by our code. Unless a written NDA is agreed upon beforehand, Syncxel Studio retains the right to showcase the completed work in our portfolio.",
    },
  ],
  licenses: [
    {
      title: "Free Components License (MIT-Style Commercial Use)",
      content:
        "All components in the Free Library are 100% free for both personal and commercial client projects. You may not repackage, redistribute, or resell these components as a competing UI kit or component library.",
    },
    {
      title: "Pro UI Packs & Templates License",
      content:
        "Purchasing a Pro UI Pack or Template via Lemon Squeezy grants you a non-exclusive license to build unlimited personal and commercial client websites. Sharing, leaking, or reselling the raw source files is strictly prohibited.",
    },
    {
      title: "Digital Product Refund & Bug-Fix Policy",
      content:
        "Because Pro UI Packs and Templates are downloadable digital source files, all sales are final and non-refundable once downloaded. However, if you encounter any technical bug in our code, we provide verified bug-fix support upon confirming your Lemon Squeezy order receipt.",
    },
  ],
  privacy: [
    {
      title: "Zero Data Sharing & Strict Confidentiality",
      content:
        "Any personal or business information you share via our contact forms, email, or WhatsApp (such as your name, phone number, email, or project details) is used solely to communicate and deliver your project. We never sell, rent, or share client data with third parties.",
    },
  ],
};

// STUDIO_CONFIG ඇතුළට මේ line එක එකතු කරන්න:
// linkedinUrl: "https://www.linkedin.com/in/your-linkedin-handle",

export const LINKEDIN_RECOMMENDATIONS = [
  {
    id: "rec-01",
    name: "Japanese Language Instructor",
    role: "Commissioned Client • JFT-Basic Practice Platform",
    date: "November 2026",
    quote:
      "Lakshan delivered a fast, well-structured exam practice platform on time. Communication was clear throughout the sprint, and our students found the interface effortless to use.",
    verifiedOnLinkedIn: true,
  },
  {
    id: "rec-02",
    name: "Hospitality & Mixology Professional",
    role: "Commissioned Client • Personal Portfolio Website",
    date: "October 2026",
    quote:
      "Clean design, smooth animations, and great attention to detail. He understood my brand direction quickly and handled everything from layout to live deployment.",
    verifiedOnLinkedIn: true,
  },
];
