// import React, { useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiOutlinePaperAirplane,
//   HiOutlineCheckCircle,
//   HiOutlineExclamationCircle,
// } from "react-icons/hi2";

// import FormField from "./FormField";
// import { projectTypes } from "../../../data/contactData";

// const initialForm = {
//   name: "",
//   email: "",
//   projectType: "",
//   message: "",
// };

// export default function ContactForm() {
//   const [formData, setFormData] = useState(initialForm);
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState("idle");
//   const reduceMotion = useReducedMotion();

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((current) => ({
//       ...current,
//       [name]: value,
//     }));

//     if (status !== "idle") {
//       setStatus("idle");
//     }
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const accessKey = import.meta.env.VITE_W3FORMS_API_KEY;

//     if (!accessKey) {
//       setStatus("error");
//       return;
//     }

//     setLoading(true);
//     setStatus("idle");

//     try {
//       const payload = new FormData();

//       payload.append("access_key", accessKey);
//       payload.append("name", formData.name.trim());
//       payload.append("email", formData.email.trim());
//       payload.append("subject", `New SyncXel Inquiry - ${formData.projectType}`);
//       payload.append("project_type", formData.projectType);
//       payload.append("message", formData.message.trim());
//       payload.append("from_name", "SyncXel Website");

//       const response = await fetch(
//         "https://api.web3forms.com/submit",
//         {
//           method: "POST",
//           body: payload,
//         }
//       );

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Submission failed.");
//       }

//       setStatus("success");
//       setFormData(initialForm);
//     } catch (error) {
//       console.error("Contact form error:", error);
//       setStatus("error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.6 }}
//       className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.06)] dark:border-white/[0.09] dark:bg-slate-950/90 dark:shadow-[0_25px_90px_rgba(0,0,0,0.25)] sm:p-8 lg:p-9"
//     >
//       <div className="mb-8">
//         <span className="text-xs text-blue-600 dark:text-blue-400">
//           contact_module.config
//         </span>

//         <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
//           Tell us about your project.
//         </h3>

//         <p className="mt-0 text-sm leading-tight text-slate-500 dark:text-slate-400">
//           Share a few details and we'll get back to you.
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <FormField
//             label="Your name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Enter your name"
//             autoComplete="name"
//             required
//           />

//           <FormField
//             label="Email address"
//             name="email"
//             type="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="you@example.com"
//             autoComplete="email"
//             required
//           />
//         </div>

//         <FormField
//           label="What are you looking for?"
//           name="projectType"
//           value={formData.projectType}
//           onChange={handleChange}
//           placeholder="Select a project type"
//           options={projectTypes}
//           required
//         />

//         <div>
//           <label
//             htmlFor="message"
//             className="text-sm font-medium text-slate-700 dark:text-slate-300"
//           >
//             Project details
//             <span className="ml-1 text-blue-500">*</span>
//           </label>

//           <textarea
//             id="message"
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             required
//             rows={5}
//             minLength={10}
//             placeholder="Tell us about your idea, goals, or requirements..."
//             className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/[0.1] dark:bg-[#111a27] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-400"
//           />
//         </div>

//         {status === "success" && (
//           <div
//             role="status"
//             className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] p-4 text-sm text-emerald-700 dark:text-emerald-400"
//           >
//             <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-lg" />
//             <p className="leading-tight">
//               Your inquiry has been submitted successfully.
//               Thank you for reaching out!
//             </p>
//           </div>
//         )}

//         {status === "error" && (
//           <div
//             role="alert"
//             className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.07] p-4 text-sm text-red-700 dark:text-red-400"
//           >
//             <HiOutlineExclamationCircle className="mt-0.5 shrink-0 text-lg" />
//             <p className="leading-tight">
//               We couldn't submit your inquiry. Please check your
//               connection and try again. If the issue continues,
//               contact us by email.
//             </p>
//           </div>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="group flex w-full items-center justify-center gap-3 rounded-xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white"
//         >
//           {loading ? "Sending inquiry..." : "Send project inquiry"}

//           {!loading && (
//             <HiOutlinePaperAirplane className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
//           )}
//         </button>

//         <p className="text-center text-xs leading-tight text-slate-400 dark:text-slate-500">
//           Your information will only be used to respond to your inquiry.
//         </p>
//       </form>
//     </motion.div>
//   );
// }

// import React, { useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// import {
//   HiOutlinePaperAirplane,
//   HiOutlineCheckCircle,
//   HiOutlineExclamationCircle,
// } from "react-icons/hi2";

// import FormField from "./FormField";
// import { projectTypes } from "../../../data/contactData";

// const initialForm = {
//   name: "",
//   email: "",
//   projectType: "",
//   message: "",
// };

// export default function ContactForm() {
//   const [formData, setFormData] = useState(initialForm);
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState("idle");

//   const reduceMotion = useReducedMotion();

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((current) => ({
//       ...current,
//       [name]: value,
//     }));

//     if (status !== "idle") {
//       setStatus("idle");
//     }
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const accessKey = import.meta.env.VITE_W3FORMS_API_KEY;

//     if (!accessKey) {
//       setStatus("error");
//       return;
//     }

//     setLoading(true);
//     setStatus("idle");

//     try {
//       const payload = new FormData();

//       payload.append("access_key", accessKey);
//       payload.append("name", formData.name.trim());
//       payload.append("email", formData.email.trim());
//       payload.append(
//         "subject",
//         `New SyncXel Inquiry - ${formData.projectType}`,
//       );
//       payload.append("project_type", formData.projectType);
//       payload.append("message", formData.message.trim());
//       payload.append("from_name", "SyncXel Website");

//       const response = await fetch("https://api.web3forms.com/submit", {
//         method: "POST",
//         body: payload,
//       });

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Submission failed.");
//       }

//       setStatus("success");
//       setFormData(initialForm);
//     } catch (error) {
//       console.error("Contact form error:", error);
//       setStatus("error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div
//       initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{ duration: 0.6 }}
//       className="rounded-2xl border border-white/[0.08] bg-[#101a2c] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.2)] sm:p-8 lg:p-9">
//       <div className="mb-8">
//         <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
//           Contact module
//         </span>

//         <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
//           Tell us about your project.
//         </h3>

//         <p className="mt-2 text-sm leading-6 text-slate-400">
//           Share a few details and we'll get back to you.
//         </p>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//           <FormField
//             label="Your name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Enter your name"
//             autoComplete="name"
//             required
//           />

//           <FormField
//             label="Email address"
//             name="email"
//             type="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="you@example.com"
//             autoComplete="email"
//             required
//           />
//         </div>

//         <FormField
//           label="What are you looking for?"
//           name="projectType"
//           value={formData.projectType}
//           onChange={handleChange}
//           placeholder="Select a project type"
//           options={projectTypes}
//           required
//         />

//         <div>
//           <label
//             htmlFor="message"
//             className="text-sm font-semibold text-slate-300">
//             Project details
//             <span className="ml-1 text-emerald-400">*</span>
//           </label>

//           <textarea
//             id="message"
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             required
//             rows={5}
//             minLength={10}
//             placeholder="Tell us about your idea, goals, or requirements..."
//             className="mt-2 w-full resize-y rounded-xl border border-white/[0.08] bg-[#080f1e] px-4 py-3.5 text-sm leading-6 text-slate-200 outline-none transition-all placeholder:text-slate-600 hover:border-white/[0.14] focus:border-emerald-400/50 focus:ring-4 focus:ring-emerald-400/10"
//           />
//         </div>

//         {status === "success" && (
//           <div
//             role="status"
//             className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4 text-sm text-emerald-400">
//             <HiOutlineCheckCircle className="mt-0.5 shrink-0 text-lg" />

//             <p className="leading-6">
//               Your inquiry has been submitted successfully. Thank you for
//               reaching out!
//             </p>
//           </div>
//         )}

//         {status === "error" && (
//           <div
//             role="alert"
//             className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm text-red-400">
//             <HiOutlineExclamationCircle className="mt-0.5 shrink-0 text-lg" />

//             <p className="leading-6">
//               We couldn't submit your inquiry. Please check your connection and
//               try again. If the issue continues, contact us by email.
//             </p>
//           </div>
//         )}

//         <button
//           type="submit"
//           disabled={loading}
//           className="group flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-400 px-6 py-4 text-sm font-bold text-[#080f1e] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50">
//           {loading ? "Sending inquiry..." : "Send project inquiry"}

//           {!loading && (
//             <HiOutlinePaperAirplane className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
//           )}
//         </button>

//         <p className="text-center text-xs leading-5 text-slate-500">
//           Your information will only be used to respond to your inquiry.
//         </p>
//       </form>
//     </motion.div>
//   );
// }

import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  HiOutlinePaperAirplane,
  HiOutlineCheckCircle,
  HiOutlineExclamationCircle,
  HiCheck,
} from "react-icons/hi2";

import FormField from "./FormField";
import { projectTypes as dataProjectTypes } from "../../../data/contactData";

const fallbackProjectTypes = [
  "Custom Website",
  "Web App / SaaS",
  "UI/UX Design",
  "Landing Page Sprint",
  "UI Pack Support",
];

const scopeMap = {
  sprint: "Landing Page Sprint",
  "full-build": "Custom Website",
  retainer: "Web App / SaaS",
};

const initialForm = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle");

  const reduceMotion = useReducedMotion();

  const availableTypes =
    Array.isArray(dataProjectTypes) && dataProjectTypes.length > 0
      ? dataProjectTypes
      : fallbackProjectTypes;

  // Auto-select service pill if navigated via /contact?scope=...
  useEffect(() => {
    const scope = searchParams.get("scope");
    if (scope && scopeMap[scope]) {
      setFormData((prev) => ({ ...prev, projectType: scopeMap[scope] }));
    }
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (status !== "idle") {
      setStatus("idle");
    }
  };

  const handleSelectType = (type) => {
    setFormData((current) => ({
      ...current,
      projectType: current.projectType === type ? "" : type,
    }));

    if (status !== "idle") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const accessKey = import.meta.env.VITE_W3FORMS_API_KEY;
    if (!accessKey) {
      setStatus("error");
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      const selectedScope = formData.projectType || "General Inquiry";
      const payload = new FormData();

      payload.append("access_key", accessKey);
      payload.append("name", formData.name.trim());
      payload.append("email", formData.email.trim());
      payload.append(
        "subject",
        `New Syncxel Studio Inquiry - ${selectedScope}`,
      );
      payload.append("project_type", selectedScope);
      payload.append("message", formData.message.trim());
      payload.append("from_name", "Syncxel Studio Website");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      setStatus("success");
      setFormData(initialForm);
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0E] p-6 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)] sm:p-8">
      {/* Top 1px Specular Emerald Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />

      <div className="mb-7">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
          // Project Brief
        </span>

        <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
          Tell us about your project.
        </h2>

        <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
          Share a few details below and we&apos;ll reply with clear next steps.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="Your Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

          <FormField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </div>

        {/* Interactive Selectable Service Pills */}
        <div>
          <label className="block text-xs font-semibold tracking-wide text-zinc-300">
            What do you need?
          </label>

          <div className="mt-2.5 flex flex-wrap gap-2">
            {availableTypes.map((type) => {
              const isSelected = formData.projectType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => handleSelectType(type)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                    isSelected
                      ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.5)]"
                      : "border-white/[0.09] bg-[#070709] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-md border transition-colors ${
                      isSelected
                        ? "border-emerald-400 bg-emerald-400 text-[#050507]"
                        : "border-white/15 bg-transparent"
                    }`}>
                    {isSelected && <HiCheck className="h-3 w-3 stroke-[2.5]" />}
                  </span>
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Details Textarea */}
        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold tracking-wide text-zinc-300">
            Project Details
            <span className="ml-1 text-emerald-400">*</span>
          </label>

          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            minLength={10}
            placeholder="Describe your project goals, timeline, features, or questions..."
            className="mt-2 w-full resize-y rounded-xl border border-white/[0.09] bg-[#070709] px-4 py-3 text-sm leading-relaxed text-[#FAFAFA] outline-none transition-all placeholder:text-zinc-600 hover:border-white/20 focus:border-emerald-400/60 focus:ring-4 focus:ring-emerald-500/10"
          />
        </div>

        {/* Status Messages */}
        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-300 sm:text-sm">
            <HiOutlineCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <p className="leading-relaxed">
              Your inquiry has been submitted successfully. Thank you for
              reaching out — we&apos;ll respond shortly!
            </p>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-300 sm:text-sm">
            <HiOutlineExclamationCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
            <p className="leading-relaxed">
              We couldn&apos;t submit your inquiry right now. Please try again
              or email us directly at{" "}
              <a
                href="mailto:syncxelofficial@gmail.com"
                className="underline hover:text-white">
                syncxelofficial@gmail.com
              </a>
              .
            </p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-400 px-6 text-sm font-bold text-[#050507] shadow-[0_0_30px_-5px_rgba(52,211,153,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? "Sending Inquiry..." : "Send Inquiry"}
          {!loading && (
            <HiOutlinePaperAirplane className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          )}
        </button>

        <p className="text-center text-[11px] text-zinc-500">
          Your details remain strictly confidential and are only used to respond
          to your inquiry.
        </p>
      </form>
    </motion.div>
  );
}
