// import { useMemo, useState } from "react";
// import SEO from "../components/common/SEO";
// import { projects } from "../data/projectsData";

// import ProjectsHeader from "../components/pages/projects/ProjectsHeader";
// import ProjectsFilters from "../components/pages/projects/ProjectsFilters";
// import ProjectsGrid from "../components/pages/projects/ProjectsGrid";
// import ProjectsCTA from "../components/pages/projects/ProjectsCTA";

// export default function ProjectsPage() {
//   const [activeCategory, setActiveCategory] = useState("All Projects");

//   const filteredProjects = useMemo(() => {
//     if (activeCategory === "All Projects") return projects;

//     return projects.filter((project) => project.category === activeCategory);
//   }, [activeCategory]);

//   return (
//     <>
//       <SEO
//         title="Our Projects & Portfolio | SyncXel"
//         description="Explore projects built by SyncXel, featuring modern web interfaces, creative frontend development, responsive designs and interactive experiences."
//         path="/projects"
//       />

//       <main className="min-h-screen overflow-hidden bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-900 dark:text-white">
//         <ProjectsHeader />

//         <section className="mx-auto max-w-7xl">
//           <ProjectsFilters
//             activeCategory={activeCategory}
//             setActiveCategory={setActiveCategory}
//             totalProjects={filteredProjects.length}
//           />

//           <ProjectsGrid projects={filteredProjects} />
//         </section>

//         <ProjectsCTA />
//       </main>
//     </>
//   );
// }

// import React, { useMemo, useState } from "react";
// import SEO from "../components/common/SEO";
// import { projects } from "../data/projectsData";

// import ProjectsHeader from "../components/pages/projects/ProjectsHeader";
// import ProjectsFilters from "../components/pages/projects/ProjectsFilters";
// import FeaturedProject from "../components/pages/projects/FeaturedProjects";
// import ProjectsGrid from "../components/pages/projects/ProjectsGrid";
// import ProjectsCTA from "../components/pages/projects/ProjectsCTA";

// export default function ProjectsPage() {
//   const [activeCategory, setActiveCategory] = useState("All Projects");

//   const allProjects = Array.isArray(projects) ? projects : [];

//   const featuredProject = useMemo(
//     () => allProjects.find((project) => project.featured),
//     [allProjects],
//   );

//   const filteredProjects = useMemo(() => {
//     if (activeCategory === "All Projects") {
//       // Avoid duplicating the featured project in the grid when viewing All Projects
//       return featuredProject
//         ? allProjects.filter((project) => project.id !== featuredProject.id)
//         : allProjects;
//     }

//     return allProjects.filter((project) => project.category === activeCategory);
//   }, [activeCategory, allProjects, featuredProject]);

//   const totalCount =
//     activeCategory === "All Projects"
//       ? allProjects.length
//       : filteredProjects.length;

//   return (
//     <>
//       <SEO
//         title="Client Projects & Case Studies | Syncxel Studio"
//         description="Explore projects built by Syncxel Studio, featuring modern React web interfaces, e-commerce platforms, SaaS dashboards, and interactive web applications."
//         path="/projects"
//       />

//       <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] text-[#FAFAFA]">
//         {/* Architectural 64px Hairline Grid */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_50%,transparent_100%)]"
//         />

//         {/* Top Emerald Studio Aurora Beam */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-[-140px] -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.15] blur-[130px]"
//         />

//         <ProjectsHeader />

//         <section className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
//           <ProjectsFilters
//             activeCategory={activeCategory}
//             setActiveCategory={setActiveCategory}
//             totalProjects={totalCount}
//           />

//           {activeCategory === "All Projects" && featuredProject && (
//             <div className="mb-8">
//               <FeaturedProject project={featuredProject} />
//             </div>
//           )}

//           <ProjectsGrid projects={filteredProjects} />
//         </section>

//         <ProjectsCTA />
//       </main>
//     </>
//   );
// }

import React, { useState, useMemo } from "react";
import { PROJECT_CATEGORIES, PROJECTS_DATA } from "../data/projectsData";
import ProjectsHeader from "../components/pages/projects/ProjectsHeader";
import ProjectCard from "../components/pages/projects/ProjectsCard";
import CaseStudyDrawer from "../components/pages/projects/CaseStudyDrawer";
import VisualConceptsSection from "../components/pages/projects/VisualConceptsSection";
import ProjectsCTA from "../components/pages/projects/ProjectsCTA";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All Work");
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const counts = useMemo(() => {
    const map = { "All Work": PROJECTS_DATA.length };
    PROJECT_CATEGORIES.forEach((cat) => {
      if (cat !== "All Work") {
        map[cat] = PROJECTS_DATA.filter((p) => p.category === cat).length;
      }
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Work") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen w-full bg-[#E4E2DF] text-[#1A1A1A]">
      <ProjectsHeader
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        categories={PROJECT_CATEGORIES}
        counts={counts}
      />

      {/* Main Projects & Live Demos Grid */}
      <section className="max-w-[1440px] mx-auto py-14 sm:py-20 px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-4 gap-y-3 sm:gap-y-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenCaseStudy={setActiveCaseStudy}
            />
          ))}
        </div>
      </section>

      {/* Option 03: Visual Concept Gallery + Lightbox */}
      <VisualConceptsSection />

      {/* Option 01: Custom Vision Conversion Banner */}
      <ProjectsCTA />

      {/* Slide-Over Case Study Drawer */}
      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </main>
  );
}
