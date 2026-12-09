"use client";

import { Printer, Download } from "lucide-react";

export default function CVPrintActions() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase bg-[#f0e9f0] hover:bg-white text-[#0b0b0b] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5a4af]"
      >
        <Download className="w-4 h-4" aria-hidden="true" />
        <span>Download CV (PDF)</span>
      </button>

      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-semibold tracking-wider uppercase bg-[#141414] hover:bg-[#1c1c1c] text-[#f0e9f0] border border-[#2a2a2a] hover:border-[#3d3d3d] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5a4af]"
      >
        <Printer className="w-4 h-4 text-[#a09f9c]" aria-hidden="true" />
        <span>Print CV</span>
      </button>
    </div>
  );
}

