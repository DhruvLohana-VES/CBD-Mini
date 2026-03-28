"use client";

import React from "react";
import { motion } from "framer-motion";

interface FeatureCardProps {
  title: string;
  icon: React.ReactNode;
  tags?: string[];
  imagePlaceholder?: boolean;
  delay?: number;
}

export function FeatureCard({ title, icon, tags, imagePlaceholder, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, type: "spring", bounce: 0.4 }}
      whileHover={{ scale: 1.02 }}
      className="relative p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl group hover:border-cyan-neon/50 transition-colors duration-500 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-neon/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 mb-8 rounded-xl bg-white/10 flex items-center justify-center text-cyan-neon group-hover:bg-cyan-neon/20 group-hover:text-cyan-glow transition-all duration-300">
          {icon}
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
          {title}
        </h3>
        
        {tags && (
          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag) => (
              <span 
                key={tag} 
                className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-neon bg-cyan-neon/10 border border-cyan-neon/20 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        {imagePlaceholder && (
          <div className="mt-8 w-full h-40 bg-navy-deep/50 rounded-xl border border-white/5 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep to-transparent z-10" />
            <div className="absolute w-[200%] h-[200%] origin-center -top-[50%] -left-[50%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-neon/20 via-transparent to-transparent opacity-50 blur-xl animate-pulse-glow" />
            {/* Blockchain Shards Placeholder Graphic */}
            <div className="absolute inset-0 flex items-center justify-center opacity-60">
               <div className="grid grid-cols-4 gap-2 rotate-12 scale-150">
                 {Array.from({ length: 16 }).map((_, i) => (
                   <div key={i} className={`w-8 h-8 rounded ${i % 3 === 0 ? 'bg-cyan-neon' : 'bg-white'} opacity-20`} />
                 ))}
               </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
