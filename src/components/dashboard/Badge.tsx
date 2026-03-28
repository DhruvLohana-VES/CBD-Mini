"use client";

import React from "react";

interface BadgeProps {
  status: "Synced" | "Relaying" | "Expired" | "ACTIVE" | "EXPIRED";
}

export function Badge({ status }: BadgeProps) {
  const styles = {
    Synced: "bg-cyan-neon/10 text-cyan-neon border-cyan-neon/30",
    Relaying: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    Expired: "bg-red-500/10 text-red-400 border-red-500/30",
    ACTIVE: "bg-cyan-neon/10 text-cyan-neon border-cyan-neon/30 shadow-[0_0_8px_rgba(34,240,255,0.4)]",
    EXPIRED: "bg-red-500/10 text-red-400 border-red-500/30",
  };

  return (
    <span className={`px-2 py-1 flex items-center gap-1.5 w-max text-[10px] font-bold uppercase tracking-wider border rounded-full ${styles[status]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === "ACTIVE" || status === "Synced" ? "bg-cyan-neon shadow-[0_0_5px_currentColor]" : status === "Relaying" ? "bg-blue-400" : "bg-red-500"}`} />
      {status}
    </span>
  );
}
