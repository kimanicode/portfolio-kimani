import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import CloudHighlights from "@/components/CloudHighlights";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import { Terminal, Cpu } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d0d0d] flex flex-col justify-between selection:bg-[#00f5d4]/20 selection:text-[#00f5d4]">
      {/* Sticky Top Header */}
      <Navbar />

      {/* Main Sections Stack */}
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <CloudHighlights />
        <Education />
        <Contact />
      </main>

      {/* Modern, editorial-style technical footer */}
      <footer className="border-t border-white/5 bg-[#0a0a0a] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Trademark details */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center space-x-2 font-mono text-xs font-bold text-white tracking-wider">
              <Cpu size={14} className="text-[#00f5d4]" />
              <span>KIMANI KARABA</span>
              <span className="text-[#00f5d4]/40 font-normal">|</span>
              <span className="text-gray-500">2026</span>
            </div>
            <p className="text-[10px] text-gray-500 font-mono tracking-wide mt-1">
              &copy; 2026. Architected with Next.js (App Router), TS, & Tailwind.
            </p>
          </div>

          {/* Compilation details */}
          <div className="flex items-center space-x-2 font-mono text-[9px] text-gray-600 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-sm">
            <span className="w-1.5 h-1.5 bg-[#00f5d4] rounded-full animate-ping"></span>
            <span>PRODUCTION_BUILD: ONLINE</span>
            <span className="text-gray-700">/</span>
            <span>ENV_PROD</span>
            <span className="text-gray-700">/</span>
            <span>BUILD_03A8F</span>
          </div>

          {/* Nav links shortcuts */}
          <div className="flex items-center space-x-4 font-mono text-[10px] text-gray-500">
            <a href="#hero" className="hover:text-[#00f5d4] transition-colors">ROOT</a>
            <span>/</span>
            <a href="#about" className="hover:text-[#00f5d4] transition-colors">ABOUT</a>
            <span>/</span>
            <a href="#experience" className="hover:text-[#00f5d4] transition-colors">EXPERIENCE</a>
            <span>/</span>
            <a href="#contact" className="hover:text-[#00f5d4] transition-colors">COMMS</a>
          </div>

        </div>
      </footer>
    </div>
  );
}
