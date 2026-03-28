"use client";

import React from "react";
import { Badge } from "./Badge";
import { FileText, Image as ImageIcon, Video, Database } from "lucide-react";

export function ActivityTable() {
  const activities = [
    {
      name: "legal_contracts_q4.enc",
      icon: <FileText size={16} />,
      status: "Synced" as const,
      size: "4.2 MB",
      time: "2 mins ago"
    },
    {
      name: "design_assets_v2.zip",
      icon: <ImageIcon size={16} />,
      status: "Relaying" as const,
      size: "128.5 MB",
      time: "14 mins ago"
    },
    {
      name: "product_demo_4k.mp4",
      icon: <Video size={16} />,
      status: "Synced" as const,
      size: "850.1 MB",
      time: "1 hour ago"
    },
    {
      name: "backup_db_jan.sql",
      icon: <Database size={16} />,
      status: "Expired" as const,
      size: "1.2 GB",
      time: "3 hours ago"
    }
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl overflow-hidden mt-8">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-white/[0.02] border-b border-white/5 text-xs font-bold tracking-widest text-gray-500 uppercase">
            <tr>
              <th className="px-6 py-4">File Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Size</th>
              <th className="px-6 py-4">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {activities.map((item, i) => (
              <tr 
                key={i} 
                className="hover:bg-white/5 transition-colors group cursor-pointer"
              >
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="text-gray-500 group-hover:text-cyan-neon transition-colors bg-white/5 p-2 rounded-lg">
                    {item.icon}
                  </div>
                  <span className="font-medium text-gray-300 group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Badge status={item.status} />
                </td>
                <td className="px-6 py-4 text-gray-400 font-mono text-xs">{item.size}</td>
                <td className="px-6 py-4 text-gray-500 text-xs">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
