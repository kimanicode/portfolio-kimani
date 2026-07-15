"use client";

import React from "react";
import { SKILL_GROUPS } from "@/lib/data";
import { motion } from "framer-motion";
import { Code, CheckCircle } from "lucide-react";

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 85, damping: 15 },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#0d0d0d] border-b border-white/5 bg-grid-dots bg-[size:48px_48px]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00f5d4]">&lt; Section &gt;</span>
              <div className="h-[1px] w-8 bg-[#00f5d4]/40"></div>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
              TECHNICAL <span className="text-[#00f5d4] font-mono font-light">CAPABILITIES</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-gray-500 uppercase max-w-xs md:text-right">
            Statically typed skills inventory across cloud, architecture, development, & deployment pipelines.
          </span>
        </div>

        {/* Group Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_GROUPS.map((group) => (
            <motion.div
              key={group.id}
              variants={cardVariants}
              className="bg-[#121212] border border-white/10 rounded-sm p-6 relative overflow-hidden flex flex-col justify-between group glow-card"
            >
              {/* Highlight bar at top of card */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${group.color}`}></div>
              
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-mono text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                    <Code size={14} className="text-[#00f5d4]" />
                    <span>{group.name}</span>
                  </h3>
                  <span className="font-mono text-[9px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-sm">
                    {group.skills.length} MODULES
                  </span>
                </div>

                {/* Badges container */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-1.5 bg-neutral-900/60 border border-white/5 px-3 py-1.5 rounded-sm text-xs font-mono text-gray-300 transition-all hover:bg-neutral-900 hover:border-[#00f5d4]/40 hover:text-white"
                    >
                      <CheckCircle size={10} className="text-[#00f5d4]/60" />
                      <span>{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative graphic in card bottom */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>COMPILED SUCCESSFULLY</span>
                <span>v3.5.2</span>
              </div>
            </motion.div>
          ))}

          {/* Editorial empty filler box to complete visual hierarchy (nice touch!) */}
          <motion.div
            variants={cardVariants}
            className="bg-[#121212]/30 border border-dashed border-white/10 rounded-sm p-6 flex flex-col justify-between text-gray-600 font-mono"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] uppercase tracking-wider text-[#00f5d4]/60">ENVIRONMENT VARIABLES</span>
                <span className="text-[9px]">SHELL</span>
              </div>
              <div className="space-y-1.5 text-xs text-gray-500">
                <p><span className="text-gray-600">LOC_DIR=</span>&quot;Nairobi, KE&quot;</p>
                <p><span className="text-gray-600">PREF_STACK=</span>&quot;TypeScript, NextJS, Docker, AWS&quot;</p>
                <p><span className="text-gray-600">LINT_STATUS=</span>&quot;0 errors, 0 warnings&quot;</p>
              </div>
            </div>
            <div className="text-[9px] uppercase tracking-widest text-[#00f5d4]/40 animate-pulse mt-8">
              &gt; STANDBY READY FOR CONTAINERIZATION
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
