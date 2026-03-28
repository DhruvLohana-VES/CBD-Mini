"use client";

import React from "react";
import { motion } from "framer-motion";
import { UploadCloud, Lock, Database, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Upload",
      desc: "Drag-and-drop seamlessly from anywhere.",
      icon: <UploadCloud size={24} />,
    },
    {
      id: 2,
      title: "Encrypt",
      desc: "AES-256 client-side encryption ensures privacy.",
      icon: <Lock size={24} />,
    },
    {
      id: 3,
      title: "Store",
      desc: "Sharded across decentralized nodes globally.",
      icon: <Database size={24} />,
    },
    {
      id: 4,
      title: "Verify",
      desc: "Continuous cryptographic proofs on-chain.",
      icon: <CheckCircle size={24} />,
    },
  ];

  return (
    <section id="network" className="py-32 relative bg-navy-dark overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-cyan-neon/5 via-navy-deep to-navy-dark pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            How It Works
          </h2>
          <div className="mt-4 w-24 h-1 bg-cyan-neon mx-auto rounded-full shadow-glow-cyan" />
        </motion.div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-white/10" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step Icon */}
                <div className="w-24 h-24 rounded-full bg-navy-deep border-2 border-white/10 flex items-center justify-center text-gray-400 group-hover:border-cyan-neon group-hover:text-cyan-neon transition-all duration-300 relative z-10 mb-8 overflow-hidden">
                  <div className="absolute inset-0 bg-cyan-neon/0 group-hover:bg-cyan-neon/10 transition-colors duration-300" />
                  <div className="absolute w-[200%] h-[200%] origin-center bg-cyan-neon/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-150" />
                  <div className="relative z-10">{step.icon}</div>
                </div>

                {/* Step Connector Label */}
                <div className="absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-cyan-neon text-navy-deep font-bold flex items-center justify-center text-sm shadow-glow-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                  {step.id}
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-neon transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="text-gray-400 leading-relaxed max-w-[250px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
