"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface DropdownProps {
  label: string;
  options: string[];
}

export function Dropdown({ label, options }: DropdownProps) {
  const [selected, setSelected] = useState(options[options.length - 1]);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-2 w-full relative">
      <label className="text-xs font-bold text-cyan-neon tracking-widest uppercase">
        {label}
      </label>
      <div 
        className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 flex items-center justify-between cursor-pointer hover:border-cyan-neon/40 transition-colors shadow-[0_4px_15px_rgba(0,0,0,0.1)] backdrop-blur-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-gray-300 font-medium text-sm tracking-wide">{selected}</span>
        <ChevronDown className={`text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-cyan-neon" : ""}`} size={16} />
      </div>

      {isOpen && (
        <div className="absolute top-[68px] left-0 w-full bg-navy-dark border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {options.map((opt) => (
            <div
              key={opt}
              className="px-4 py-3 hover:bg-cyan-neon/10 hover:text-cyan-neon font-medium text-gray-400 text-sm cursor-pointer transition-colors"
              onClick={() => {
                setSelected(opt);
                setIsOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
