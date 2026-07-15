"use client";

import React from "react";
import { CLOUD_HIGHLIGHTS } from "@/lib/data";
import { Container, GitMerge, Database, Cpu, Flame, Cloud } from "lucide-react";
import { motion } from "framer-motion";

// Typesafe icon component lookup map
const ICON_MAP: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Container: Container,
  GitMerge: GitMerge,
  Database: Database,
  Cpu: Cpu,
  Flame: Flame,
  Cloud: Cloud,
};

export default function CloudHighlights() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 80, damping: 15 },
    },
  };

  return (
    <section id="cloud" className="py-24 relative overflow-hidden bg-[#0d0d0d] border-b border-white/5 bg-grid-dots bg-[size:48px_48px]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#00f5d4]">&lt; Section &gt;</span>
              <div className="h-[1px] w-8 bg-[#00f5d4]/40"></div>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
              CLOUD & SaaS <span className="text-[#00f5d4] font-mono font-light">HIGHLIGHTS</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-gray-500 uppercase max-w-xs md:text-right">
            Architectural patterns, runtime scaling, and automation workflows.
          </span>
        </div>

        {/* Responsive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CLOUD_HIGHLIGHTS.map((item) => {
            const IconComponent = ICON_MAP[item.iconName] || Cloud;
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="bg-[#121212] border border-white/10 rounded-sm p-6 flex flex-col justify-between hover:shadow-[0_0_20px_#00f5d4] hover:border-[#00f5d4]/40 transition-all duration-300 group cursor-default relative overflow-hidden"
              >
                {/* Visual tech indicator corner */}
                <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none overflow-hidden">
                  <div className="absolute top-[-10px] right-[-10px] w-4 h-4 bg-[#00f5d4]/10 border-b border-l border-white/10 transform rotate-45 transition-colors group-hover:bg-[#00f5d4]/20 group-hover:border-[#00f5d4]/40"></div>
                </div>

                <div>
                  {/* Icon */}
                  <div className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/5 rounded-sm mb-6 group-hover:bg-[#00f5d4]/10 group-hover:border-[#00f5d4]/20 group-hover:text-[#00f5d4] text-gray-400 transition-all duration-300 shadow-inner">
                    <IconComponent className="stroke-[1.5] transition-transform duration-500 group-hover:rotate-12" size={20} />
                  </div>

                  {/* Title */}
                  <h3 className="font-mono text-base font-bold text-white uppercase tracking-wider mb-2 select-none">
                    {item.title}
                  </h3>

                  {/* One line description */}
                  <p className="text-sm text-gray-400 font-sans leading-relaxed select-none mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Editorial Technical Stamp */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                  <span>ENG_MODULE_INIT</span>
                  <span className="text-[#00f5d4]/40 font-bold group-hover:text-[#00f5d4] transition-colors uppercase">
                    DEPLOYED
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
