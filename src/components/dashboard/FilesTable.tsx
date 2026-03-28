"use client";

import React from "react";
import { Badge } from "./Badge";
import { FileText, Image as ImageIcon, Database, Archive, MoreVertical } from "lucide-react";

export function FilesTable() {
  const files = [
    {
      id: "ARCH-V1-2024.zip",
      icon: <Archive size={16} />,
      hash: "QmXoyp...3V4z",
      expiry: "Nov 24, 2025",
      status: "ACTIVE" as const,
    },
    {
      id: "Mainnet_Asset_01.png",
      icon: <ImageIcon size={16} />,
      hash: "QmT8z7...aM91",
      expiry: "Dec 12, 2024",
      status: "ACTIVE" as const,
    },
    {
      id: "Legacy_Report_Q3.pdf",
      icon: <FileText size={16} />,
      hash: "QmY9w2...kL02",
      expiry: "Expired",
      status: "EXPIRED" as const,
    },
    {
      id: "Deployment_v2.sh",
      icon: <Database size={16} />,
      hash: "QmB2v6...pQ4k",
      expiry: "Jan 05, 2026",
      status: "ACTIVE" as const,
    }
  ];

  return (
    <div className="bg-navy-deep/20 border border-white/5 rounded-3xl backdrop-blur-md overflow-hidden relative">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="bg-[#0B0F1A]/80 border-b border-white/5 text-xs font-bold tracking-widest text-gray-500 uppercase h-14">
            <tr>
              <th className="px-6 py-4 font-bold">File ID</th>
              <th className="px-6 py-4 font-bold">Content Hash</th>
              <th className="px-6 py-4 font-bold text-center">Expiry Time</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {files.map((file, i) => (
              <tr 
                key={i} 
                className="hover:bg-white/5 transition-colors group cursor-pointer"
              >
                <td className="px-6 py-[18px] flex items-center gap-4">
                  <div className="text-gray-400 bg-white/5 border border-white/5 p-2 rounded-xl group-hover:bg-white/10 group-hover:text-cyan-neon transition-colors">
                    {file.icon}
                  </div>
                  <span className="font-medium text-gray-300 group-hover:text-white transition-colors text-[13px] tracking-wide">
                    {file.id}
                  </span>
                </td>
                <td className="px-6 py-[18px]">
                  <span className="bg-white/5 px-3 py-1.5 rounded-md font-mono text-xs text-cyan-neon/80 border border-white/5">
                    {file.hash}
                  </span>
                </td>
                <td className="px-6 py-[18px] text-gray-400 text-xs text-center font-medium">
                  {file.expiry}
                </td>
                <td className="px-6 py-[18px]">
                  <Badge status={file.status} />
                </td>
                <td className="px-6 py-[18px] text-right">
                  <button className="p-2 text-gray-500 hover:text-cyan-neon bg-transparent hover:bg-cyan-neon/10 rounded-lg transition-colors cursor-pointer inline-flex">
                    <MoreVertical size={16} />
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
