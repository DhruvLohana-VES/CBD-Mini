"use client";

import React from "react";
import { AlertOctagon, FileText, Download, Shield } from "lucide-react";

export function RevokeTable() {
  const sharedAssets = [
    {
      wallet: "0xA23...9F12",
      label: "External Auditor",
      asset: "Q3_Financial_Vault.zip",
      date: "Oct 12, 2023",
      icon: <FileText size={16} className="text-gray-400" />,
      avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=A23&backgroundColor=1e293b",
    },
    {
      wallet: "0xBD4...E541",
      label: "Development Team",
      asset: "Project_Alpha_Specs.pdf",
      date: "Nov 04, 2023",
      icon: <Download size={16} className="text-gray-400" />,
      avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=BD4&backgroundColor=1e293b",
    },
    {
      wallet: "0x112...88CC",
      label: "Backup Wallet",
      asset: "All Assets (Owner level)",
      date: "Aug 22, 2023",
      icon: <Shield size={16} className="text-gray-400" />,
      avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=112&backgroundColor=1e293b",
    },
  ];

  return (
    <div className="bg-navy-deep/20 border border-white/5 rounded-3xl p-6 md:p-8 backdrop-blur-md overflow-hidden relative group hover:border-white/10 transition-colors duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
            <AlertOctagon className="text-red-400" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Revoke Access</h2>
            <p className="text-sm text-gray-400 font-medium leading-relaxed">
              A list of all entities currently holding permissions.
            </p>
          </div>
        </div>

        <div className="bg-cyan-neon/10 border border-cyan-neon/30 text-cyan-neon text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(34,240,255,0.2)] whitespace-nowrap">
          3 ACTIVE SHARES
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400 border-collapse">
          <thead className="bg-[#0B0F1A]/80 border-b border-white/5 text-xs font-bold tracking-widest text-gray-500 uppercase h-14">
            <tr>
              <th className="px-6 py-4 rounded-tl-xl text-xs font-bold w-1/3">Wallet Entity</th>
              <th className="px-6 py-4 text-xs font-bold">Shared Asset</th>
              <th className="px-6 py-4 text-xs font-bold text-center">Date Granted</th>
              <th className="px-6 py-4 rounded-tr-xl text-xs font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {sharedAssets.map((item, i) => (
              <tr 
                key={i} 
                className="hover:bg-white/5 transition-colors group cursor-default"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <img 
                      src={item.avatarUrl} 
                      alt="Avatar" 
                      className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 object-cover" 
                    />
                    <div>
                      <h3 className="font-bold text-white text-base font-mono mb-1">{item.wallet}</h3>
                      <p className="text-xs text-gray-500 font-medium">{item.label}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-gray-300 font-medium">{item.asset}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-gray-400 text-xs font-medium text-center">
                  {item.date}
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="px-5 py-2 rounded-full border border-red-500/30 text-red-400 bg-red-500/5 hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] active:scale-95 transition-all text-xs font-bold uppercase tracking-wider">
                    Revoke
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
