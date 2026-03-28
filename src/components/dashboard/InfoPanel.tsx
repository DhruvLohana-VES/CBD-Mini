"use client";

import React from "react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export function InfoPanel() {
  const securityFeatures = [
    "End-to-end AES-256 encryption applied before sharding.",
    "Distributed across 12+ independent nodes worldwide.",
    "Immutable proof of storage recorded on DeChain.",
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Vault Security Card */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-neon/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-10 -top-10 opacity-[0.03] rotate-12 transition-transform duration-700 group-hover:rotate-45">
          <ShieldCheck size={180} />
        </div>

        <div className="flex items-center gap-3 mb-8 relative z-10">
          <ShieldCheck className="text-cyan-neon" size={28} />
          <h3 className="text-xl font-bold tracking-wide text-white">Vault Security</h3>
        </div>

        <ul className="space-y-6 mb-10 relative z-10">
          {securityFeatures.map((feat, i) => (
            <li key={i} className="flex items-start gap-4">
              <CheckCircle2 className="text-cyan-neon mt-1 min-w-[20px]" size={20} />
              <p className="text-sm text-gray-300 leading-relaxed font-medium">
                {feat}
              </p>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 pt-6 pb-2 space-y-4 relative z-10">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-medium">Estimated Fee</span>
            <span className="text-white font-bold tracking-wide">0.0042 ETH</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400 font-medium">Gas (Gwei)</span>
            <span className="text-cyan-neon font-semibold tracking-wide flex items-center gap-2">
              14.5 <span className="text-green-400 text-xs">Low</span>
            </span>
          </div>
        </div>

        <button className="w-full relative mt-8 overflow-hidden rounded-full font-bold text-lg text-navy-deep px-8 py-4 bg-gradient-to-r from-cyan-neon to-cyan-400 shadow-[0_0_20px_rgba(34,240,255,0.4)] hover:shadow-[0_0_30px_rgba(34,240,255,0.7)] hover:scale-[1.02] transition-all duration-300 transform group active:scale-95">
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          <span className="relative z-10 flex items-center justify-center gap-2">
             <div className="w-2 h-2 rounded-full border-2 border-navy-deep animate-ping" />
             Upload to DeStore
          </span>
        </button>
      </div>
      
      {/* Below Info - Tags */}
      <div className="flex flex-wrap gap-3">
        {["SHA-256 READY", "MULTI-REGION", "P2P-V2"].map(tag => (
          <span key={tag} className="px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-cyan-neon border border-cyan-neon/30 rounded-full bg-cyan-neon/5 shadow-[0_0_10px_rgba(34,240,255,0.05)]">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
