import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// Subtle, lightweight micro-particles (28 instead of 300 for silky 60fps)
const dustParticles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 11) % 96) + 2}%`,
  top: `${((i * 53 + 7) % 88) + 4}%`,
  size: i % 5 === 0 ? 2.5 : 1.5,
  duration: 4 + (i % 4) * 1.5,
  delay: (i % 7) * 0.6,
}));

// Vertical light beams gliding cleanly along the 64px architectural grid
const verticalBeams = [
  { left: "16%", delay: 0, duration: 7 },
  { left: "38%", delay: 3.2, duration: 8.5 },
  { left: "64%", delay: 1.5, duration: 7.5 },
  { left: "84%", delay: 4.8, duration: 9 },
];

// Horizontal subtle scanner beams
const horizontalBeams = [
  { top: "24%", delay: 2, duration: 9 },
  { top: "58%", delay: 6, duration: 10 },
];

export default function BackgroundAtmosphere() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#050507]">
      {/* Architectural 64px Hairline Grid */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 65% at 50% 10%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 50% 10%, #000 50%, transparent 100%)",
        }}
      />

      {/* Primary Top Emerald Studio Spotlight */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                opacity: [0.55, 0.8, 0.55],
                scale: [1, 1.06, 1],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[-180px] h-[480px] w-[860px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(20,184,166,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Secondary Subtle Side Depth Glows */}
      <div
        className="absolute -left-32 top-[30%] h-[420px] w-[420px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -right-32 top-[45%] h-[420px] w-[420px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(52,211,153,0.16) 0%, transparent 70%)",
        }}
      />

      {/* Traveling Vertical Emerald Grid Beams */}
      {!shouldReduceMotion &&
        verticalBeams.map((beam, i) => (
          <motion.div
            key={`v-beam-${i}`}
            className="absolute top-0 w-px"
            style={{
              left: beam.left,
              height: "160px",
              background:
                "linear-gradient(to bottom, transparent, rgba(52,211,153,0.75), transparent)",
              boxShadow: "0 0 12px rgba(16,185,129,0.5)",
            }}
            initial={{ y: "-200px", opacity: 0 }}
            animate={{ y: ["-200px", "1050px"], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "linear",
            }}
          />
        ))}

      {/* Traveling Horizontal Emerald Grid Beams */}
      {!shouldReduceMotion &&
        horizontalBeams.map((beam, i) => (
          <motion.div
            key={`h-beam-${i}`}
            className="absolute left-0 h-px"
            style={{
              top: beam.top,
              width: "180px",
              background:
                "linear-gradient(to right, transparent, rgba(52,211,153,0.55), transparent)",
            }}
            initial={{ x: "-200px", opacity: 0 }}
            animate={{ x: ["-200px", "1600px"], opacity: [0, 0.85, 0.85, 0] }}
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "linear",
            }}
          />
        ))}

      {/* Subtle Floating Ambient Dust Particles */}
      {dustParticles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute hidden rounded-full bg-emerald-300/60 sm:block"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px rgba(52,211,153,0.45)",
          }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.25 }
              : {
                  opacity: [0.1, 0.65, 0.1],
                  y: [0, -14, 0],
                }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Smooth Bottom Fade into Next Section */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050507] via-[#050507]/80 to-transparent" />
    </div>
  );
}
