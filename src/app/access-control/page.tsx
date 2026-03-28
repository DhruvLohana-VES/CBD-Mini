import React from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { GrantAccessCard } from "@/components/dashboard/GrantAccessCard";
import { CheckAccessCard } from "@/components/dashboard/CheckAccessCard";
import { RevokeTable } from "@/components/dashboard/RevokeTable";

export const metadata = {
  title: "DeStore | Access Control",
  description: "Manage permissions and secure your data vault with cryptographic precision.",
};

export default function AccessControlPage() {
  return (
    <div className="min-h-screen bg-navy-deep text-white selection:bg-cyan-neon/30 overflow-hidden relative font-sans">
      {/* Background gradients and grid */}
      <div className="absolute inset-0 bg-navy-gradient pointer-events-none" />
      <div className="absolute inset-0 bg-vertical-grid opacity-20 pointer-events-none" />
      <div className="absolute top-[0%] left-[20%] w-[600px] h-[600px] bg-cyan-neon/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[150px] pointer-events-none" />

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
          <div className="max-w-[1400px] mx-auto flex flex-col gap-8 lg:gap-10">
            
            {/* Header */}
            <div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 drop-shadow-md">
                Access Control
              </h1>
              <p className="text-gray-400 font-medium text-sm md:text-base leading-relaxed max-w-2xl">
                Manage permissions and secure your data vault. Grant, revoke, and audit access with <span className="text-cyan-neon">cryptographic precision</span>.
              </p>
            </div>

            {/* Top Cards: Grant (Left/Center) & Check (Right) */}
            <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
              <div className="xl:flex-[2]">
                <GrantAccessCard />
              </div>
              <div className="xl:flex-[1]">
                <CheckAccessCard />
              </div>
            </div>

            {/* Lower Section: Revoke Area */}
            <div className="w-full">
              <RevokeTable />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
