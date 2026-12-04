// import React, { useEffect, useState } from "react";
// import { FaGithub } from "react-icons/fa6";
// import { LuStar } from "react-icons/lu";

// const REPO_OWNER = "lakshan-beast";
// const REPO_NAME = "syncxel-studio-ui";
// const CACHE_KEY = "syncxel_github_stars_cache";
// const CACHE_TTL = 1000 * 60 * 60; // පැය 1ක් cache කරලා තියාගන්නවා

// export default function GitHubStarButton({ className = "" }) {
//   const [stars, setStars] = useState(null);

//   useEffect(() => {
//     let isMounted = true;

//     const loadStars = async () => {
//       try {
//         const cached = localStorage.getItem(CACHE_KEY);
//         if (cached) {
//           const { count, timestamp } = JSON.parse(cached);
//           if (Date.now() - timestamp < CACHE_TTL) {
//             if (isMounted) setStars(count);
//             return;
//           }
//         }

//         const res = await fetch(
//           `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`,
//         );
//         if (!res.ok) return;
//         const data = await res.json();
//         const count =
//           typeof data.stargazers_count === "number"
//             ? data.stargazers_count
//             : null;

//         if (count !== null) {
//           localStorage.setItem(
//             CACHE_KEY,
//             JSON.stringify({ count, timestamp: Date.now() }),
//           );
//           if (isMounted) setStars(count);
//         }
//       } catch {
//         // Offline හෝ repo එක තාම public නැත්නම් silent fallback
//       }
//     };

//     loadStars();
//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <a
//       href={`https://github.com/${REPO_OWNER}/${REPO_NAME}`}
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label="Star Syncxel UI on GitHub"
//       className={`group inline-flex items-center gap-2 rounded-xl border border-[#1A1A1A]/15 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-all duration-200 shadow-2xs ${className}`}>
//       <FaGithub className="w-4 h-4 text-[#1A1A1A] group-hover:text-white transition-colors" />
//       <span>Star UI Repo</span>
//       <span className="inline-flex items-center gap-1 rounded-md bg-[#E4E2DF] group-hover:bg-[#F98B1D] group-hover:text-[#1A1A1A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1A1A1A] transition-colors">
//         <LuStar className="w-3 h-3 fill-[#F98B1D] text-[#F98B1D] group-hover:fill-[#1A1A1A] group-hover:text-[#1A1A1A]" />
//         {stars !== null && stars > 0 ? stars : "OSS"}
//       </span>
//     </a>
//   );
// }

import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { LuStar } from "react-icons/lu";

const REPO_OWNER = "lakshan-beast";
const REPO_NAME = "syncxel-studio-ui";
const CACHE_KEY = "syncxel_github_stars_cache";
const CACHE_TTL = 1000 * 60 * 60; // පැය 1ක් cache කරලා තියාගන්නවා

export default function GitHubStarButton({ className = "" }) {
  const [stars, setStars] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadStars = async () => {
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { count, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_TTL) {
            if (isMounted) setStars(count);
            return;
          }
        }

        const res = await fetch(
          `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}`,
        );
        if (!res.ok) return;
        const data = await res.json();
        const count =
          typeof data.stargazers_count === "number"
            ? data.stargazers_count
            : null;

        if (count !== null) {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ count, timestamp: Date.now() }),
          );
          if (isMounted) setStars(count);
        }
      } catch {
        // Offline හෝ network error එකකදී silent fallback
      }
    };

    loadStars();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <a
      href={`https://github.com/${REPO_OWNER}/${REPO_NAME}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Star Syncxel Studio UI on GitHub"
      className={`group inline-flex items-center gap-2 rounded-xl border border-[#1A1A1A]/12 bg-[#ECEAE7] hover:bg-[#1A1A1A] hover:text-white px-3.5 py-2.5 text-xs font-semibold text-[#1A1A1A] transition-all duration-200 shadow-2xs ${className}`}>
      <FaGithub className="w-4 h-4 text-[#1A1A1A] group-hover:text-white transition-colors" />
      <span className="hidden lg:inline">Star UI</span>
      <span className="inline-flex items-center gap-1 rounded-md bg-[#E4E2DF] group-hover:bg-[#F98B1D] group-hover:text-[#1A1A1A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1A1A1A] transition-colors">
        <LuStar className="w-3 h-3 fill-[#F98B1D] text-[#F98B1D] group-hover:fill-[#1A1A1A] group-hover:text-[#1A1A1A]" />
        {stars !== null && stars > 0 ? stars : "OSS"}
      </span>
    </a>
  );
}
