"use client";

import React from "react";
import { MessageCircle, Globe, Terminal, Hash } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const links = ["Documentation", "Whitepaper", "GitHub", "Privacy Policy"];
  const socials = [<MessageCircle key="twitter" size={18} />, <Terminal key="github" size={18} />, <Hash key="discord" size={18} />, <Globe key="linkedin" size={18} />];

  return (
    <footer className="bg-navy-deep border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-cyan-neon shadow-glow-cyan flex items-center justify-center">
                <span className="text-navy-deep font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                De<span className="text-cyan-neon">Store</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-[250px]">
              Empowering global decentralized storage infrastructure.
            </p>
            <div className="flex justify-center md:justify-start gap-4 mt-6">
               {socials.map((icon, i) => (
                 <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex flex-col items-center justify-center text-gray-400 hover:text-cyan-neon hover:border-cyan-neon transition-all duration-300">
                   {icon}
                 </a>
               ))}
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 lg:gap-12 w-full md:w-auto mt-8 md:mt-0 items-center md:items-start text-center md:text-left">
             <div className="flex flex-col space-y-4">
               <h4 className="text-white font-bold tracking-wide uppercase text-xs mb-2 text-cyan-neon">Resources</h4>
               {links.slice(0, 2).map((link) => (
                  <a key={link} href="#" className="text-gray-400 text-sm hover:text-cyan-neon transition-colors duration-200">
                    {link}
                  </a>
               ))}
             </div>
             <div className="flex flex-col space-y-4">
               <h4 className="text-white font-bold tracking-wide uppercase text-xs mb-2 text-cyan-neon">Company</h4>
               {links.slice(2, 4).map((link) => (
                  <a key={link} href="#" className="text-gray-400 text-sm hover:text-cyan-neon transition-colors duration-200">
                    {link}
                  </a>
               ))}
             </div>
          </div>
          
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-center text-center">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} DeStore Protocol. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
