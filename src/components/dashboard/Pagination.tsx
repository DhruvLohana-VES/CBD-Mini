"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination() {
  const pages = [1, 2, 3];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      <span className="text-gray-400 text-sm font-medium tracking-wide">
        Showing 4 of 1,024 files
      </span>
      
      <div className="flex items-center gap-2">
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-colors">
          <ChevronLeft size={16} />
        </button>
        
        {pages.map((p) => (
          <button
            key={p}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              p === 1
                ? "bg-white/10 text-white border border-white/20 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {p}
          </button>
        ))}
        
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
