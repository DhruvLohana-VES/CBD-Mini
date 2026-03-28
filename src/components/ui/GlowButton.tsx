"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlowButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "outline";
  children: React.ReactNode;
  className?: string;
}

export function GlowButton({
  variant = "primary",
  children,
  className,
  ...props
}: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 overflow-hidden group",
        variant === "primary"
          ? "bg-cyan-neon text-navy-deep shadow-glow-cyan hover:shadow-glow-cyan-lg"
          : "bg-transparent border-2 border-cyan-neon text-cyan-neon hover:bg-cyan-neon/10",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === "primary" && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      )}
    </motion.button>
  );
}
