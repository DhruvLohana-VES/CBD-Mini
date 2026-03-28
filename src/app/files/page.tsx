import React from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { StatCard } from "@/components/dashboard/StatCard";
import { FilesTable } from "@/components/dashboard/FilesTable";
import { SearchBar } from "@/components/dashboard/SearchBar";
import { Pagination } from "@/components/dashboard/Pagination";
import { HardDrive, FileText, Network, TrendingUp } from "lucide-react";

export const metadata = {
  title: "DeStore | My Files",
  description: "Secure, distributed, and user-owned decentralized storage platform.",
};

export default function MyFilesPage() {
  return (
    <div className="min-h-screen bg-navy-deep text-white selection:bg-cyan-neon/30 overflow-hidden relative font-sans">
      {/* Background gradients and grid */}
      <div className="absolute inset-0 bg-navy-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-vertical-grid opacity-20 pointer-events-none" />
      <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-cyan-neon/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Navbar */}
      <Navbar />

      {/* Dashboard Layout */}
      <div className="pt-[76px] flex h-screen">
        {/* Left Sidebar */}
        <div className="hidden lg:block w-64 shrink-0">
          <Sidebar />
        </div>

        {/* Main Content Area */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto w-full">
          <div className="max-w-[1500px] mx-auto flex flex-col gap-10">
            
            {/* Header and Search */}
            <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 drop-shadow-md">
                  My Files
                </h1>
                <p className="text-gray-400 font-medium text-sm md:text-base leading-relaxed max-w-2xl">
                  Manage your encrypted assets stored across the decentralized network with high-fidelity security protocols.
                </p>
              </div>
              
              <div className="flex w-full xl:w-auto">
                <SearchBar />
              </div>
            </div>

            {/* Stat Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard 
                title="Storage Used"
                value="128.4 GB"
                subtext="21.4 GB / 32.0 GB allocated"
                icon={<HardDrive size={28} />}
                progress={65}
                subtextClass="text-gray-500 italic mt-6 hidden"
              />
              <StatCard 
                title="Total Files"
                value="1,024"
                subtext="+12% this month"
                icon={<FileText size={28} />}
                subtextIcon={<TrendingUp size={14} />}
              />
              <StatCard 
                title="Active Nodes"
                value="42"
                subtext="Global Sharding"
                icon={<Network size={28} />}
                subtextIcon={<Network size={14} />}
                subtextClass="text-gray-400 font-medium"
              />
            </div>

            {/* Files Table Section */}
            <div className="w-full flex flex-col gap-2">
              <FilesTable />
              <Pagination />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
