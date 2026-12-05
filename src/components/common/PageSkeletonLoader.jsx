import React from "react";

export default function PageSkeletonLoader() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="relative min-h-screen w-full bg-[#E4E2DF] pt-32 sm:pt-36 pb-20 px-5 sm:px-10 lg:px-14 overflow-hidden">
      {/* Top Tangerine Loading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-[#1A1A1A]/10 overflow-hidden">
        <div className="h-full w-1/3 bg-[#F98B1D] animate-[pulse_1.1s_ease-in-out_infinite] rounded-r-full" />
      </div>

      <div className="max-w-[1440px] mx-auto space-y-12 animate-pulse">
        {/* Stepped Architectural Header Skeleton */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="h-4 w-28 rounded-md bg-[#D5D1C9]" />
            <div className="h-5 w-32 rounded-md bg-[#1A1A1A]/15" />
          </div>

          <div className="space-y-2.5 pt-2">
            <div className="h-10 sm:h-12 w-3/4 rounded-xl bg-[#D5D1C9]" />
            <div className="ml-4 sm:ml-12 h-10 sm:h-12 w-2/3 rounded-xl bg-[#D5D1C9]" />
            <div className="ml-8 sm:ml-24 h-10 sm:h-12 w-1/2 rounded-xl bg-[#F98B1D]/25" />
          </div>

          <div className="pt-2 space-y-2 max-w-xl">
            <div className="h-3.5 w-full rounded bg-[#D5D1C9]/80" />
            <div className="h-3.5 w-4/5 rounded bg-[#D5D1C9]/80" />
          </div>
        </div>

        {/* Filter Pills Skeleton Row */}
        <div className="pt-6 border-t border-[#1A1A1A]/10 flex flex-wrap gap-2.5">
          {[110, 135, 120, 145].map((w, idx) => (
            <div
              key={idx}
              style={{ width: `${w}px` }}
              className="h-9 rounded-xl bg-[#F3F1ED] border border-[#1A1A1A]/8"
            />
          ))}
        </div>

        {/* Facebook-Style Bento Content Cards Skeleton Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#1A1A1A]/10 bg-[#F3F1ED] p-6 space-y-5">
              {/* Card Top Meta Row */}
              <div className="flex items-center justify-between">
                <div className="h-5 w-24 rounded-lg bg-[#E4E2DF]" />
                <div className="h-5 w-16 rounded-lg bg-[#E4E2DF]" />
              </div>

              {/* Media / Preview Placeholder */}
              <div className="h-40 w-full rounded-xl bg-[#E4E2DF]" />

              {/* Title & Paragraph Lines */}
              <div className="space-y-2.5">
                <div className="h-5 w-3/4 rounded-md bg-[#E4E2DF]" />
                <div className="h-3 w-full rounded bg-[#E4E2DF]/80" />
                <div className="h-3 w-5/6 rounded bg-[#E4E2DF]/80" />
              </div>

              {/* Bottom Action Button Placeholder */}
              <div className="pt-2 flex items-center gap-2.5">
                <div className="h-10 flex-1 rounded-xl bg-[#1A1A1A]/12" />
                <div className="h-10 w-24 rounded-xl bg-[#E4E2DF]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
