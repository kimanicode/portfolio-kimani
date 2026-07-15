"use client";

import React from "react";
import { motion } from "framer-motion";
import { QUICK_STATS } from "@/lib/data";
import { Sparkles, Terminal } from "lucide-react";

export default function About() {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 20 },
    },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0d0d0d] border-b border-white/5">
      {/* Decorative vertical lines */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none"></div>
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00f5d4]">&lt; Section &gt;</span>
            <div className="h-[1px] w-8 bg-[#00f5d4]/40"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
            ABOUT <span className="text-[#00f5d4] font-mono font-light">ME</span>
          </h2>
        </div>

        {/* Grid Layout (Two Column) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Bio paragraph */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div className="font-mono text-xs text-gray-500 flex items-center space-x-2">
              <Terminal size={14} className="text-[#00f5d4]" />
              <span>kimani_karaba_profile.md</span>
            </div>
            
            <p className="text-xl md:text-2xl text-white font-sans font-light leading-relaxed select-none">
              I am a results-driven engineer building and deploying cloud-native web applications across SaaS and enterprise environments.
            </p>
            
            <p className="text-base text-gray-400 font-sans leading-relaxed select-none">
              Skilled in containerization, CI/CD pipeline automation, scalable API architecture, and serverless technology deployment. I focus on creating high-performance systems with strict typing and robust data orchestration patterns, bridging the gap between pixel-perfect responsive design and secure production infrastructure.
            </p>

            <div className="pt-4 border-t border-white/5 flex items-center gap-3">
              <Sparkles size={16} className="text-[#00f5d4]" />
              <span className="text-xs font-mono tracking-wider text-gray-400 uppercase">
                Delivered production systems for government, e-commerce, and open-source clients.
              </span>
            </div>
          </motion.div>

          {/* Right Column: Quick Stats Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cardVariants}
            className="lg:col-span-5 flex items-center"
          >
            <div className="w-full bg-[#121212] border border-white/10 rounded-sm p-8 glow-card relative overflow-hidden group">
              {/* Top border accent line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#00f5d4]"></div>
              
              {/* Background watermark icon */}
              <div className="absolute -bottom-8 -right-8 text-white/[0.02] transform -rotate-12 group-hover:scale-110 transition-transform duration-500">
                <Terminal size={220} className="stroke-[1]" />
              </div>

              <h3 className="font-mono text-sm text-[#00f5d4] uppercase tracking-wider mb-8 flex items-center justify-between">
                <span>SYSTEM DIAGNOSTICS</span>
                <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-sm">ACTIVE</span>
              </h3>

              {/* Stats loop */}
              <div className="space-y-8 relative z-10">
                {QUICK_STATS.map((stat, index) => (
                  <div key={index} className="flex flex-col border-b border-white/5 pb-4 last:border-b-0 last:pb-0">
                    <span className="font-mono text-4xl font-extrabold text-white tracking-tight flex items-center">
                      {stat.value}
                      <span className="text-[#00f5d4] text-glow ml-0.5">.</span>
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-gray-400 mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
