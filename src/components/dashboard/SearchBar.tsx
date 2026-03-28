"use client";

import React from "react";
import { Search, Filter } from "lucide-react";

export function SearchBar() {
  return (
    <div className="flex items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
      <div className="relative flex-1 md:w-80">
        <input
          type="text"
          placeholder="Search hash or ID..."
          className="w-full h-10 bg-white/5 border border-white/10 rounded-full pl-10 pr-4 text-sm text-gray-300 tracking-wide focus:outline-none focus:border-cyan-neon/40 hover:border-white/20 transition-all placeholder:text-gray-500 backdrop-blur-md"
        />
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
      </div>

      <button className="flex items-center gap-2 h-10 px-5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-sm font-semibold tracking-wide text-gray-300 hover:text-white backdrop-blur-md shrink-0">
        <Filter size={16} />
        Filter
      </button>
    </div>
  );
}
