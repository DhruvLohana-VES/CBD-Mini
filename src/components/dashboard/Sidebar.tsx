"use client";

import React from "react";
import { LayoutDashboard, CloudUpload, Folder, Lock, User } from "lucide-react";
import { ProgressBar } from "./ProgressBar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Upload", href: "/upload", icon: <CloudUpload size={20} /> },
    { name: "My Files", href: "/files", icon: <Folder size={20} /> },
    { name: "Access Control", href: "/access-control", icon: <Lock size={20} /> },
  ];

  return (
    <aside className="fixed left-0 top-[76px] h-[calc(100vh-76px)] w-64 border-r border-white/5 bg-navy-deep/50 backdrop-blur-md flex flex-col pt-8 pb-6 px-4">
      {/* User Profile Card */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 rounded-full bg-cyan-neon/10 border border-cyan-neon/30 flex items-center justify-center text-cyan-neon overflow-hidden">
          <User size={24} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white tracking-wide">0x71C...7E1</h3>
          <p className="text-xs text-cyan-neon font-medium">2.45 ETH</p>
        </div>
      </div>

      {/* Menu Navigation */}
      <nav className="flex-1 flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-neon/20 to-transparent border border-cyan-neon/30 text-cyan-neon shadow-[inset_0_0_20px_rgba(34,240,255,0.1)] relative"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-cyan-neon rounded-r-md shadow-[0_0_10px_#22F0FF]" />
              )}
              <span className={`${isActive ? "text-cyan-neon drop-shadow-[0_0_8px_rgba(34,240,255,0.8)]" : ""}`}>{item.icon}</span>
              <span className={`font-semibold text-sm ${isActive ? "text-cyan-neon drop-shadow-[0_0_8px_rgba(34,240,255,0.8)]" : ""}`}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Storage usage */}
      <div className="mt-auto bg-white/5 border border-white/5 rounded-2xl p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-gray-400">Storage Used: 65%</span>
        </div>
        <ProgressBar progress={65} className="mb-4" />
        <button className="w-full py-2 text-xs font-semibold text-cyan-neon border border-cyan-neon/30 rounded-lg hover:bg-cyan-neon/10 transition-colors">
          Upgrade Storage
        </button>
      </div>
    </aside>
  );
}
