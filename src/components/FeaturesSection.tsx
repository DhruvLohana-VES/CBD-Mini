"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Globe, Leaf, Wallet } from "lucide-react";
import { FeatureCard } from "./FeatureCard";

export function FeaturesSection() {
  const features = [
    {
      title: "Uncompromising Encryption",
      icon: <Shield size={28} />,
      tags: ["AES-256-GCM", "Zero Knowledge"],
    },
    {
      title: "Global Distribution",
      icon: <Globe size={28} />,
      imagePlaceholder: true,
    },
    {
      title: "Eco-Friendly Consensus",
      icon: <Leaf size={28} />,
    },
    {
      title: "Native Wallet Integration",
      icon: <Wallet size={28} />,
    },
  ];

  return (
    <section id="explore" className="py-32 relative bg-navy-deep overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-neon/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-blue/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            The Architecture of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-accent-blue">Trust</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built from the ground up for resilience, privacy, and seamless interoperability.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              icon={feature.icon}
              tags={feature.tags}
              imagePlaceholder={feature.imagePlaceholder}
              delay={0.2 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
