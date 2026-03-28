"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, ShieldAlert, ArrowRight } from "lucide-react";

export function NodePanel() {
  const nodes = [
    { name: "US-West-1 (Primary)", ping: "42ms", status: "green", statusColor: "bg-green-400" },
    { name: "EU-Central-1", ping: "118ms", status: "yellow", statusColor: "bg-yellow-400" },
    { name: "AP-Southeast-2", ping: "Timeout", status: "red", statusColor: "bg-red-500" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Node Distribution Card */}
      <h3 className="text-xl font-bold tracking-wide text-white">Node Distribution</h3>
      
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl group hover:border-cyan-neon/20 transition-colors">
        {/* Map Placeholder */}
        <div className="relative w-full aspect-square bg-navy-deep border border-white/5 rounded-2xl flex items-center justify-center overflow-hidden mb-8 group-hover:border-cyan-neon/30 transition-all shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(34, 240, 255, 0.4) 1px, transparent 0)', backgroundSize: '16px 16px' }} />
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-hero-glow mix-blend-screen"
          />
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-5xl font-extrabold text-white drop-shadow-lg mb-1">08</h2>
            <p className="text-xs font-bold tracking-widest text-cyan-neon uppercase drop-shadow-md">Global Nodes</p>
          </div>
          <Globe className="absolute -bottom-10 -right-10 text-cyan-neon/10" size={180} />
        </div>

        {/* Node List */}
        <ul className="space-y-3">
          {nodes.map((node, i) => (
            <motion.li 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${node.statusColor} shadow-[0_0_8px_currentColor]`} />
                <span className="text-sm font-medium text-gray-300">{node.name}</span>
              </div>
              <span className={`text-xs font-semibold ${node.status === "red" ? "text-red-400" : "text-gray-400"}`}>
                {node.ping}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Info Card underneath */}
      <div className="bg-gradient-to-br from-cyan-neon/10 to-transparent border border-cyan-neon/20 rounded-3xl p-6 backdrop-blur-md relative overflow-hidden group hover:border-cyan-neon/40 transition-colors cursor-pointer">
        <div className="absolute top-2 right-2 w-16 h-16 bg-cyan-neon/20 rounded-full blur-2xl pointer-events-none group-hover:bg-cyan-neon/30 transition-colors" />
        
        <div className="flex items-start gap-4 z-10 relative">
          <div className="bg-cyan-neon/20 p-2.5 rounded-full text-cyan-neon border border-cyan-neon/30 group-hover:bg-cyan-neon group-hover:text-navy-deep transition-all">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h4 className="text-white font-bold leading-none mb-2">Need more shards?</h4>
            <p className="text-xs text-gray-400 font-medium leading-relaxed mb-4">
              Increase redundancy by replicating your data across 5 additional decentralized nodes.
            </p>
            <div className="flex items-center gap-2 text-cyan-neon text-xs font-bold hover:underline underline-offset-4">
              Learn about sharding <ArrowRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
