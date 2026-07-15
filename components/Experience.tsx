"use client";

import React from "react";
import { TIMELINE_ITEMS } from "@/lib/data";
import { motion } from "framer-motion";
import { Calendar, Briefcase, ChevronRight } from "lucide-react";

export default function Experience() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#0d0d0d] border-b border-white/5">
      {/* Editorial Decorative Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-grid-dots bg-[size:36px_36px] opacity-[0.4]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00f5d4]">&lt; Section &gt;</span>
            <div className="h-[1px] w-8 bg-[#00f5d4]/40"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
            PROFESSIONAL <span className="text-[#00f5d4] font-mono font-light">EXPERIENCE</span>
          </h2>
        </div>

        {/* Timeline wrapper */}
        <div className="relative pl-6 md:pl-10 max-w-4xl">
          {/* Glowing vertical line */}
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#00f5d4] via-[#00f5d4] to-[#00f5d4]/10 shadow-[0_0_10px_#00f5d4] opacity-80"></div>

          {/* Cards loop */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-12"
          >
            {TIMELINE_ITEMS.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="relative group"
              >
                {/* Glowing Node Dot on Timeline */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-[12px] h-[12px] md:w-[16px] md:h-[16px] rounded-full bg-[#0d0d0d] border-2 md:border-3 border-[#00f5d4] shadow-[0_0_8px_#00f5d4] group-hover:scale-125 transition-transform duration-300 z-20"></div>

                {/* Main Card Content */}
                <div className="bg-[#121212] border border-white/10 rounded-sm p-6 md:p-8 glow-card transition-all relative">
                  {/* Subtle code watermark */}
                  <div className="absolute right-6 top-6 text-white/[0.01] font-mono text-8xl font-bold select-none pointer-events-none">
                    //0{TIMELINE_ITEMS.indexOf(item) + 1}
                  </div>

                  {/* Header metadata */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                    <div>
                      <span className="font-mono text-[10px] text-[#00f5d4] uppercase tracking-wider bg-[#00f5d4]/10 px-2 py-0.5 rounded-sm mb-1 inline-block">
                        {item.company}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2 select-none">
                        <Briefcase size={16} className="text-gray-400" />
                        {item.title}
                      </h3>
                    </div>
                    
                    <div className="flex items-center space-x-1.5 text-gray-400 font-mono text-xs border border-white/5 bg-white/[0.02] px-3 py-1 rounded-sm w-fit">
                      <Calendar size={12} className="text-[#00f5d4]/80" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Bullets List */}
                  <ul className="space-y-3 relative z-10">
                    {item.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-400 leading-relaxed font-sans select-none">
                        <ChevronRight size={14} className="text-[#00f5d4] shrink-0 mt-1 mr-2" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
