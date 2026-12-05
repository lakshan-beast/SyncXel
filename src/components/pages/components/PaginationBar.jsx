import React from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

export default function PaginationBar({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="mt-12 pt-6 border-t border-[#1A1A1A]/12 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="font-mono text-xs font-semibold text-[#1A1A1A]/70">
        SHOWING{" "}
        <span className="text-[#1A1A1A]">
          {String(startItem).padStart(2, "0")}–{String(endItem).padStart(2, "0")}
        </span>{" "}
        OF <span className="text-[#1A1A1A]">{totalItems}</span> COMPONENTS
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex items-center gap-1 rounded-xl border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white disabled:opacity-40 disabled:pointer-events-none px-3.5 py-2 font-pixel text-[10px] uppercase tracking-wider text-[#1A1A1A] transition-colors cursor-pointer"
        >
          <LuChevronLeft className="w-3.5 h-3.5" />
          <span>PREV</span>
        </button>

        {Array.from({ length: totalPages }, (_, idx) => {
          const page = idx + 1;
          const active = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`h-9 min-w-[36px] rounded-xl border px-2.5 font-mono text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? "bg-[#F98B1D] text-[#1A1A1A] border-[#F98B1D]"
                  : "bg-[#F3F1ED] text-[#1A1A1A]/80 border-[#1A1A1A]/12 hover:bg-white"
              }`}
            >
              {String(page).padStart(2, "0")}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex items-center gap-1 rounded-xl border border-[#1A1A1A]/14 bg-[#F3F1ED] hover:bg-[#1A1A1A] hover:text-white disabled:opacity-40 disabled:pointer-events-none px-3.5 py-2 font-pixel text-[10px] uppercase tracking-wider text-[#1A1A1A] transition-colors cursor-pointer"
        >
          <span>NEXT</span>
          <LuChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}