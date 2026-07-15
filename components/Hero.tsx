"use client";

import React from "react";
import { Terminal, ArrowUpRight, Cloud, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-dots bg-[#0d0d0d] border-b border-white/5"
    >
      {/* Editorial Decorative Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-6 md:px-12">
        <div className="w-[1px] h-full bg-gradient-to-b from-white/10 via-transparent to-transparent"></div>
        <div className="w-[1px] h-full bg-gradient-to-b from-white/10 via-transparent to-transparent hidden md:block"></div>
        <div className="w-[1px] h-full bg-gradient-to-b from-white/10 via-transparent to-transparent"></div>
      </div>

      {/* Radiant Glow Orb in upper right */}
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-[#00f5d4]/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[5%] w-[250px] h-[250px] rounded-full bg-[#f5a623]/5 blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 w-full">
        {/* Text Area (7 cols on desktop) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          {/* Tag badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-neutral-900 border border-white/10 px-3 py-1.5 w-fit rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-[#00f5d4] animate-pulse"></span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400">
              LOCATED: NAIROBI, KENYA
            </span>
          </motion.div>

          {/* Heading Name */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4"
          >
            <span className="font-mono text-gray-500 text-3xl sm:text-4xl block mb-2 font-normal font-mono">
              Hi, I am
            </span>
            KIMANI KARABA
          </motion.h1>

          {/* Title description */}
          <motion.h2
            variants={itemVariants}
            className="font-mono text-base sm:text-xl text-[#00f5d4] font-medium tracking-wide uppercase mb-6 flex items-center flex-wrap gap-2"
          >
            Fullstack Software Engineer 
            <span className="text-gray-600 hidden sm:inline">|</span> 
            <span className="text-gray-300">Cloud & SaaS/PaaS Specialist</span>
          </motion.h2>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-2xl text-gray-400 max-w-xl font-sans font-light leading-relaxed mb-8"
          >
            &ldquo;Architecting cloud-native systems that scale.&rdquo;
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <a
              href="#experience"
              className="flex items-center space-x-2 bg-[#00f5d4] hover:bg-[#00f5d4]/90 text-charcoal font-mono text-xs uppercase tracking-wider font-bold px-6 py-3.5 rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_#00f5d4] group"
            >
              <span>View Projects</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a
              href="#contact"
              className="flex items-center space-x-2 bg-transparent hover:bg-neutral-900 border border-white/10 hover:border-white/20 text-white font-mono text-xs uppercase tracking-wider px-6 py-3.5 rounded-sm transition-all duration-300"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Interactive Terminal / Code Aesthetic Widget (5 cols on desktop) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
          className="lg:col-span-5 relative w-full"
        >
          {/* Geometric card styling */}
          <div className="w-full bg-[#121212]/90 rounded-md border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-sm">
            {/* Terminal header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#1c1c1c] border-b border-white/10">
              <div className="flex items-center space-x-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
              </div>
              <span className="font-mono text-[10px] tracking-wide text-gray-500 uppercase flex items-center gap-1.5">
                <Terminal size={10} className="text-[#00f5d4]" />
                zsh - session
              </span>
            </div>

            {/* Terminal Body */}
            <div className="p-5 font-mono text-xs leading-6 text-gray-300">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-[#00f5d4]">$</span>
                <span className="text-gray-400">whoami</span>
              </div>
              <p className="text-white font-semibold pl-4 mb-4">kimani-karaba</p>

              <div className="flex items-center space-x-2 mb-2">
                <span className="text-[#00f5d4]">$</span>
                <span className="text-gray-400">cat skills_focus.json</span>
              </div>
              <div className="pl-4 text-emerald-400 mb-4 bg-black/30 p-3 rounded-sm border border-white/5">
                <p className="text-[#f5a623]">&#123;</p>
                <p className="pl-4"><span className="text-purple-400">&quot;core&quot;</span>: <span className="text-cyan-300">&quot;Fullstack Software Engineering&quot;</span>,</p>
                <p className="pl-4"><span className="text-purple-400">&quot;specialization&quot;</span>: <span className="text-cyan-300">&quot;Cloud & SaaS/PaaS Systems&quot;</span>,</p>
                <p className="pl-4"><span className="text-purple-400">&quot;architectures&quot;</span>: [<span className="text-teal-300">&quot;Microservices&quot;</span>, <span className="text-teal-300">&quot;Serverless&quot;</span>],</p>
                <p className="pl-4"><span className="text-purple-400">&quot;techStack&quot;</span>: [<span className="text-teal-300">&quot;Next.js&quot;</span>, <span className="text-teal-300">&quot;Docker&quot;</span>, <span className="text-teal-300">&quot;AWS&quot;</span>, <span className="text-teal-300">&quot;PG&quot;</span>]</p>
                <p className="text-[#f5a623]">&#125;</p>
              </div>

              <div className="flex items-start mb-2 space-x-2">
                <span className="text-[#00f5d4]">$</span>
                <div className="flex-1">
                  <span className="text-gray-400">deploy --environment production</span>
                  <div className="mt-1 text-gray-500 flex items-center space-x-2">
                    <Cloud size={12} className="text-[#00f5d4]" />
                    <span>Orchestrating container deployment...</span>
                  </div>
                  <div className="mt-1 text-[#00f5d4] flex items-center space-x-2">
                    <Play size={10} className="fill-[#00f5d4]" />
                    <span className="text-glow">System ready. Blinking for inputs</span>
                    <span className="w-1.5 h-3.5 bg-[#00f5d4] inline-block animate-cursor-blink ml-1"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Underlay element for editorial geometric offset */}
          <div className="absolute -bottom-2 -right-2 w-full h-full border border-dashed border-[#00f5d4]/20 rounded-md pointer-events-none -z-10"></div>
        </motion.div>
      </div>

      {/* Down arrow indicator leading to About */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none">
        <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
          Scroll Down
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#00f5d4] to-transparent animate-pulse"></div>
      </div>
    </section>
  );
}
