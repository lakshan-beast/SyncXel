// import photographerImage from "../assets/photograpy-website.png"

// export const premiumKits = [
//   // Photographer Portfolio & Agency Kit
//   {
//     id: "kit-photographer",
//     title: "Photographer Portfolio & Agency Kit",
//     category: "Full Template Suite",
//     price: "$19",
//     sales: "05+ Happy Clients",
//     description:
//       "Complete dark-mode ready photographer website template with Navbar, Hero, Services, Contact, Footer, and Framer Motion animations fully integrated.",
//     previewImg: photographerImage,
//     demoUrl: "https://photography-website-puce-omega.vercel.app",
//     checkoutUrl: "https://syncxel-webs-solutions.lemonsqueezy.com/checkout/buy/edabf257-1747-4fb1-bdfc-eb65e74bf1eb",
//   },
// ];

import photographerImage from "../assets/photograpy-website.png";

export const TEMPLATE_CATEGORIES = [
  "All Templates",
  "Full Template Suite",
  "SaaS & Landing",
  "E-Commerce Starter",
];

export const premiumKits = [
  // 01. Photographer Portfolio & Agency Kit
  {
    id: "kit-photographer",
    title: "Photographer Portfolio & Agency Kit",
    category: "Full Template Suite",
    price: "$19",
    sales: "05+ Happy Clients",
    description:
      "Complete dark-mode ready photographer & creative agency website template with Navbar, Hero, Portfolio Gallery, Services, Contact, Footer, and Framer Motion animations fully integrated.",
    includedSections: [
      "Responsive Glassmorphic Navbar",
      "Animated Hero & Showcase Grid",
      "Services & Packages Layout",
      "Contact Form & Custom Footer",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    previewImg: photographerImage,
    demoUrl: "https://photography-website-puce-omega.vercel.app",
    checkoutUrl:
      "https://syncxel-webs-solutions.lemonsqueezy.com/checkout/buy/edabf257-1747-4fb1-bdfc-eb65e74bf1eb",
  },

  /* =========================================================================
     ADD NEW TEMPLATES HERE (Uncomment & fill when publishing to Lemon Squeezy)
     =========================================================================
  {
    id: "kit-devsync-saas",
    title: "DevSync AI — SaaS Waitlist & Product Starter",
    category: "SaaS & Landing",
    price: "$24",
    sales: "New Release",
    description:
      "High-converting SaaS launch landing page with interactive feature bento grids, pricing toggles, FAQ accordion, and waitlist capture.",
    includedSections: [
      "Interactive Feature Bento Grid",
      "Monthly / Yearly Pricing Switcher",
      "Waitlist Capture & Social Proof",
      "SEO & Mobile Responsive",
    ],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    previewImg: null,
    demoUrl: "https://your-demo-url.vercel.app",
    checkoutUrl: "https://syncxel-webs-solutions.lemonsqueezy.com/checkout/buy/...",
  },
  ========================================================================= */
];
