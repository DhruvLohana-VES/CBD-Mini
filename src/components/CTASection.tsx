"use client";

import React from "react";
import { motion } from "framer-motion";
import { GlowButton } from "./ui/GlowButton";

export function CTASection() {
  return (
    <section className="py-24 relative bg-navy-deep px-6">
      <div className="max-w-5xl mx-auto rounded-3xl p-1 relative overflow-hidden group">
        
        {/* Animated Gradient Border Layer */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-neon via-accent-blue to-purple-500 rounded-3xl opacity-30 group-hover:opacity-60 transition-opacity duration-700 animate-[spin_10s_linear_infinite]" />
        
        {/* Glassmorphism Inner Container */}
        <div className="relative z-10 bg-navy-dark/95 backdrop-blur-3xl rounded-3xl p-12 md:p-20 flex flex-col items-center text-center shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-neon/10 blur-[80px] pointer-events-none rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-blue/10 blur-[80px] pointer-events-none rounded-full" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative z-20"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight max-w-2xl leading-tight">
              Ready to reclaim your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-accent-blue">
                digital identity?
              </span>
            </h2>
            
            <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
              Join thousands of early adopters securing the decentralized web today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <GlowButton className="text-lg px-10 py-4 w-full sm:w-auto">
                Get Started Now
              </GlowButton>
              <GlowButton variant="outline" className="text-lg px-10 py-4 w-full sm:w-auto shadow-glass">
                View Pricing
              </GlowButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
