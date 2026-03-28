"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CloudUpload } from "lucide-react";
import { GlowButton } from "@/components/ui/GlowButton";

export function UploadBox() {
  const [isDragActive, setIsDragActive] = useState(false);

  return (
    <div
      className={`relative w-full aspect-[16/9] lg:aspect-[2/1] rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8 overflow-hidden group ${
        isDragActive
          ? "border-cyan-neon bg-cyan-neon/5 shadow-glow-cyan"
          : "border-cyan-neon/30 hover:border-cyan-neon/60 bg-white/5 backdrop-blur-sm"
      }`}
      onDragEnter={() => setIsDragActive(true)}
      onDragLeave={() => setIsDragActive(false)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragActive(false);
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-neon/5 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div
           animate={{ y: isDragActive ? -10 : 0 }}
           className="w-20 h-20 rounded-full bg-navy-deep border-4 border-cyan-neon/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,240,255,0.15)] group-hover:border-cyan-neon/50 transition-colors"
        >
          <CloudUpload className="text-cyan-neon w-10 h-10 drop-shadow-[0_0_8px_rgba(34,240,255,0.8)]" />
        </motion.div>
        
        <h3 className="text-2xl font-bold text-white mb-3">Drag & Drop Files</h3>
        <p className="text-gray-400 max-w-sm mb-8">
          Support for any file type up to 5GB. All data is automatically sharded and encrypted.
        </p>
        
        <GlowButton variant="outline" className="px-8 py-3 bg-navy-deep/50 hover:bg-cyan-neon/10 border-cyan-neon/40 text-cyan-neon rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(34,240,255,0.1)]">
          Browse Local Storage
        </GlowButton>
      </div>

      <AnimatePresence>
         {isDragActive && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="absolute inset-0 border-4 border-cyan-neon rounded-3xl pointer-events-none z-20 shadow-[inset_0_0_50px_rgba(34,240,255,0.2)]" 
           />
         )}
      </AnimatePresence>
    </div>
  );
}
