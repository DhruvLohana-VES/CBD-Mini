"use client";

import React from "react";

interface InputFieldProps {
  label: string;
  value: string;
  readOnly?: boolean;
}

export function InputField({ label, value, readOnly = false }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-xs font-bold text-cyan-neon tracking-widest uppercase">
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          value={value}
          readOnly={readOnly}
          className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-gray-300 font-mono text-sm tracking-wide focus:outline-none focus:border-cyan-neon/50 focus:bg-cyan-neon/5 transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,0.2)] placeholder-gray-500"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-4 bg-cyan-neon animate-pulse-glow rounded-sm" />
      </div>
    </div>
  );
}
