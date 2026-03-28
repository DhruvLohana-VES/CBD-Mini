import React from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { StatCard } from "@/components/dashboard/StatCard";
import { ActivityTable } from "@/components/dashboard/ActivityTable";
import { NodePanel } from "@/components/dashboard/NodePanel";
import { GlowButton } from "@/components/ui/GlowButton";
import { Settings, Plus, FileText, Key, Clock, HardDrive, TrendingUp, Network, TimerOff } from "lucide-react";

export const metadata = {
  title: "DeStore | Dashboard",
  description: "Secure, distributed, and user-owned decentralized storage platform.",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-navy-deep text-white selection:bg-cyan-neon/30 overflow-hidden relative font-sans">
      {/* Background gradients and grid */}
      <div className="absolute inset-0 bg-navy-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-vertical-grid opacity-20 pointer-events-none" />
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-neon/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[150px] pointer-events-none" />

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
          <div className="max-w-[1500px] mx-auto flex flex-col xl:flex-row gap-8 lg:gap-12">
            
            {/* Center Panel (Main Dashboard Content) */}
            <div className="flex-1 flex flex-col gap-8">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 drop-shadow-md">
                    Vault Overview
                  </h1>
                  <p className="text-gray-400 font-medium text-sm md:text-base leading-relaxed">
                    Decentralized storage nodes are healthy and synchronized.
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-semibold tracking-wide text-gray-300 hover:text-white">
                    <Settings size={18} />
                    Node Config
                  </button>
                  <GlowButton className="flex items-center gap-2 px-6 py-2.5 text-sm">
                    <Plus size={18} />
                    New Upload
                  </GlowButton>
                </div>
              </div>

              {/* Stat Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                  title="Total Files"
                  value="1,248"
                  subtext="+12% this month"
                  icon={<FileText size={28} />}
                  subtextIcon={<TrendingUp size={14} />}
                />
                <StatCard 
                  title="Active Access"
                  value="42"
                  subtext="3 Nodes Active"
                  icon={<Key size={28} />}
                  subtextIcon={<Network size={14} />}
                />
                <StatCard 
                  title="Expired Files"
                  value="7"
                  subtext="Auto-purge in 2d"
                  icon={<TimerOff size={28} />}
                  subtextIcon={<Clock size={14} />}
                  subtextClass="text-red-400/80"
                />
                <StatCard 
                  title="Storage Usage"
                  value="65%"
                  subtext="21.4 GB / 32.0 GB allocated"
                  icon={<HardDrive size={28} />}
                  progress={65}
                  progressText="65% used"
                  subtextClass="text-gray-500 italic mt-6"
                />
              </div>

              {/* Recent Activity Section */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold tracking-wide text-white">Recent Activity</h3>
                  <button className="text-sm font-bold text-cyan-neon hover:text-white transition-colors">
                    View All Activity
                  </button>
                </div>
                <ActivityTable />
              </div>
            </div>

            {/* Right Panel (Node + Storage) */}
            <div className="w-full xl:w-[420px] shrink-0 xl:pt-2">
              <NodePanel />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
