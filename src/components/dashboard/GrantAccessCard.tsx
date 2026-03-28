"use client";

import React, { useState } from "react";
import { UserPlus, Wallet, ShieldCheck } from "lucide-react";
import { Dropdown } from "./Dropdown";

export function GrantAccessCard() {
  const [wallet, setWallet] = useState("");

  return (
    <div className="bg-navy-deep/20 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden group hover:border-cyan-neon/20 transition-all duration-300">
      {/* Header */}
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 group-hover:border-cyan-neon/30 transition-colors">
          <UserPlus className="text-gray-300 group-hover:text-cyan-neon transition-colors" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Grant Access</h2>
          <p className="text-sm text-gray-400 font-medium leading-relaxed">
            Authorize a new wallet to access your encrypted files.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 flex flex-col gap-2 relative">
          <label className="text-[11px] font-bold text-cyan-neon tracking-widest uppercase">
            Recipient Wallet
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="0x..."
              value={wallet}
              onChange={(e) => setWallet(e.target.value)}
              className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-gray-300 font-mono text-sm tracking-wide focus:outline-none focus:border-cyan-neon/50 hover:border-white/20 transition-all placeholder-gray-500"
            />
            <Wallet className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          </div>
        </div>

        <div className="flex-1">
          <Dropdown 
            label="File ID / Selection" 
            options={["Project_Alpha_Specs.pdf", "Q3_Financial_Vault.zip", "All Assets (Owner level)"]} 
          />
        </div>
      </div>

      {/* Footer Callout and CTA */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-neon/10 blur-2xl pointer-events-none rounded-full translate-x-1/2 -translate-y-1/2" />
        
        <div className="flex items-start sm:items-center gap-4 relative z-10">
          <div className="text-cyan-neon mt-1 sm:mt-0 relative shrink-0">
            <ShieldCheck size={20} />
            <div className="absolute inset-0 bg-cyan-neon blur-sm opacity-50" />
          </div>
          <p className="text-sm text-gray-300 font-medium">
            Access will be permanent until revoked manually.
          </p>
        </div>

        <button className="whitespace-nowrap rounded-full font-bold text-[13px] text-navy-deep px-8 py-3 bg-gradient-to-r from-cyan-neon to-cyan-300 shadow-[0_0_15px_rgba(34,240,255,0.4)] hover:shadow-[0_0_25px_rgba(34,240,255,0.7)] hover:scale-[1.02] transition-all duration-300 transform active:scale-95 relative z-10">
          Grant Permissions
        </button>
      </div>
    </div>
  );
}
