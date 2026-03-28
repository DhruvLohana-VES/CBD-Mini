"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string;
  subtext?: string;
  icon: React.ReactNode;
  subtextIcon?: React.ReactNode;
  subtextClass?: string;
  progress?: number;
  progressText?: string;
}

export function StatCard({ title, value, subtext, icon, subtextIcon, subtextClass = "text-cyan-neon", progress, progressText }: StatCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-navy-deep/40 border border-white/5 hover:border-cyan-neon/30 hover:shadow-[0_0_15px_rgba(34,240,255,0.15)] transition-all duration-300 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden group flex flex-col justify-between h-44"
    >
      <div className="absolute -right-4 -top-4 opacity-[0.03] rotate-12 transition-transform duration-700 group-hover:rotate-45 text-white">
        <div className="scale-[3]">{icon}</div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-xs flex items-center gap-2 font-bold text-gray-400 tracking-widest uppercase">
            {title}
            {progressText && <span className="text-gray-500 normal-case tracking-normal">{progressText}</span>}
          </h4>
          <div className="text-gray-500/50 group-hover:text-cyan-neon/40 transition-colors duration-300">
            {icon}
          </div>
        </div>
        
        <h2 className="text-[2.5rem] leading-none font-bold tracking-tight text-white drop-shadow-md">
          {value}
        </h2>
        
        {progress !== undefined && (
          <div className="mt-4 mb-2">
            <div className="w-full h-2.5 rounded-full bg-white/5 overflow-hidden relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full bg-cyan-neon shadow-[0_0_10px_#22F0FF]"
              />
            </div>
          </div>
        )}
      </div>

      <div className={`flex items-center gap-2 text-xs font-semibold ${subtextClass} mt-auto`}>
        {subtextIcon}
        <span>{subtext}</span>
      </div>
    </motion.div>
  );
}
