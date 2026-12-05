// import React from "react";
// import { motion, useReducedMotion } from "framer-motion";

// import ContactInfo from "./ContactInfo";
// import ContactForm from "./ContactForm";

// import ContactHeader from "./ContactHeader";

// export default function ContactSection() {
//   const reduceMotion = useReducedMotion();

//   return (
//     <section
//       id="contact-section"
//       className="relative isolate overflow-hidden  px-5 py-24 bg-slate-50 dark:bg-slate-900/80 sm:px-8 lg:px-12 lg:py-32">
//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute -right-40 -top-10 h-80 w-80 rounded-full bg-blue-400/50 blur-[120px] dark:bg-blue-500/20" />

//         <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-indigo-400/60 blur-[120px] dark:bg-indigo-500/20" />
//       </div>

//       <div className="relative mx-auto max-w-7xl">
//         <ContactHeader />

//         {/* Main content */}
//         <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
//           <div className="lg:col-span-5">
//             <ContactInfo />
//           </div>

//           <div className="lg:col-span-7">
//             <ContactForm />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// import React from "react";

// import ContactInfo from "./ContactInfo";
// import ContactForm from "./ContactForm";
// import ContactHeader from "./ContactHeader";

// export default function ContactSection() {
//   return (
//     <section
//       id="contact-section"
//       className="relative isolate overflow-hidden bg-[#080f1e] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
//       {/* Background atmosphere */}
//       <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute -right-40 -top-20 h-80 w-80 rounded-full bg-emerald-400/[0.07] blur-[120px]" />
//         <div className="absolute -bottom-20 -left-40 h-80 w-80 rounded-full bg-teal-400/[0.06] blur-[120px]" />
//       </div>

//       <div className="relative mx-auto max-w-7xl">
//         <ContactHeader />

//         <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-9">
//           <div className="lg:col-span-5">
//             <ContactInfo />
//           </div>

//           <div className="lg:col-span-7">
//             <ContactForm />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import ContactHeader from "./ContactHeader";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactSection() {
  return (
    <section
      id="contact-section"
      className="relative isolate overflow-hidden bg-[#050507] px-5 pb-20 pt-36 sm:px-8 sm:pb-24 sm:pt-44 lg:px-10">
      {/* Architectural 64px Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      {/* Top Emerald Studio Aurora Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.15] blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <ContactHeader />

        {/* Asymmetric 2-Column Hub: Form Left, Direct Channels & Steps Right */}
        <div className="mt-12 grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
