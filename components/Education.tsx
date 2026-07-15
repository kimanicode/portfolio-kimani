"use client";

import React from "react";
import { EDUCATION_INFO } from "@/lib/data";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#0d0d0d] border-b border-white/5">
      {/* Decorative vertical divider alignment line */}
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00f5d4]">&lt; Section &gt;</span>
            <div className="h-[1px] w-8 bg-[#00f5d4]/40"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
            EDUCATION & <span className="text-[#00f5d4] font-mono font-light">CREDENTIALS</span>
          </h2>
        </div>

        {/* Education Editorial Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 80, damping: 15 }}
          className="max-w-3xl"
        >
          <div className="bg-[#121212] border border-white/10 rounded-sm p-8 glow-card relative overflow-hidden group">
            {/* Top border accent highlight line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00f5d4] to-cyan-500"></div>

            {/* Corner visual graphic */}
            <div className="absolute -bottom-8 -right-8 text-white/[0.01] transform rotate-12 pointer-events-none select-none">
              <GraduationCap size={220} className="stroke-[1]" />
            </div>

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
              {/* College and Degree details */}
              <div className="space-y-4">
                <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/5 rounded-sm text-[#00f5d4]">
                  <GraduationCap size={24} className="stroke-[1.5]" />
                </div>
                
                <div>
                  <span className="font-mono text-xs text-gray-500 uppercase tracking-widest block mb-1">
                    {EDUCATION_INFO.university}
                  </span>
                  <h3 className="text-2xl font-bold text-white tracking-tight font-sans select-none">
                    {EDUCATION_INFO.degree}
                  </h3>
                </div>
              </div>

              {/* Honors badge */}
              <div className="flex items-center space-x-2 bg-[#00f5d4]/10 border border-[#00f5d4]/20 px-4 py-2 w-fit rounded-sm self-start">
                <Award size={14} className="text-[#00f5d4]" />
                <span className="font-mono text-xs text-[#00f5d4] uppercase tracking-wider font-semibold">
                  {EDUCATION_INFO.honors}
                </span>
              </div>
            </div>

            {/* Relevant Coursework segment */}
            <div className="pt-6 border-t border-white/5 relative z-10">
              <h4 className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2 select-none">
                <BookOpen size={12} className="text-[#00f5d4]" />
                <span>CORE ENGINEERING SYLLABUS</span>
              </h4>
              
              <div className="flex flex-wrap gap-2">
                {EDUCATION_INFO.coursework.map((course, index) => (
                  <span
                    key={index}
                    className="bg-neutral-900 border border-white/5 px-3 py-1.5 rounded-sm font-mono text-xs text-gray-300 transition-colors hover:border-[#00f5d4]/30 hover:text-white"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Academic stamp footer */}
            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600 select-none">
              <span>INSTITUTIONAL_ID: KCA_UNI_2025</span>
              <span>VERIFIED_CREDENTIAL</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
