import React from "react";
import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { UploadBox } from "@/components/dashboard/UploadBox";
import { InputField } from "@/components/dashboard/InputField";
import { Dropdown } from "@/components/dashboard/Dropdown";
import { InfoPanel } from "@/components/dashboard/InfoPanel";

export const metadata = {
  title: "DeStore | Upload",
  description: "Secure, distributed, and user-owned decentralized storage platform.",
};

export default function UploadPage() {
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
          <div className="max-w-[1400px] mx-auto flex flex-col xl:flex-row gap-8 lg:gap-12">
            
            {/* Center Panel (Upload UI) */}
            <div className="flex-1 flex flex-col gap-8">
              <div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-3 drop-shadow-md">
                  Secure Upload
                </h1>
                <p className="text-gray-400 font-medium text-sm md:text-base leading-relaxed max-w-2xl">
                  Encrypt and distribute your data across the decentralized vault. Your files, your keys, your sovereignty.
                </p>
              </div>

              {/* Drag and Drop Box */}
              <UploadBox />

              {/* Bottom Input Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                <InputField 
                  label="FILE HASH (SIMULATED)" 
                  value="sha256:7f83b1657ff1fc53b92d41a586311b..." 
                  readOnly 
                />
                <Dropdown 
                  label="EXPIRY DURATION" 
                  options={["1 hour", "1 day", "1 week", "Permanent Storage"]} 
                />
              </div>
            </div>

            {/* Right Panel (Info Card) */}
            <div className="w-full xl:w-[420px] shrink-0">
              <InfoPanel />
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
