"use client";

import React, { useState } from "react";
import { CheckSquare, Search, History } from "lucide-react";

export function CheckAccessCard() {
  const [address, setAddress] = useState("");

  return (
    <div className="bg-navy-deep/20 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden group hover:border-white/10 transition-all duration-300 flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center border border-accent-blue/20">
          <CheckSquare className="text-accent-blue group-hover:text-blue-400 transition-colors" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white mb-2">Check Access</h2>
          <p className="text-sm text-gray-400 font-medium leading-relaxed">
            Verify if a specific address has active permissions for your vault.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-4 mb-auto">
        <input
          type="text"
          placeholder="Enter wallet address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-gray-300 font-mono text-sm tracking-wide focus:outline-none focus:border-cyan-neon/50 hover:border-white/20 transition-all placeholder-gray-500"
        />
        
        <button className="w-full h-12 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 text-sm font-semibold text-gray-300 hover:text-white">
          <Search size={16} />
          Audit Address
        </button>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          <History size={16} className="text-gray-400" />
        </div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Last Audit</p>
          <p className="text-sm font-bold text-white">2 hours ago</p>
        </div>
      </div>
    </div>
  );
}
