"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Architecture", href: "#cloud" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  // Monitor page scroll to update active state and navbar background density
  useEffect(() => {
    const handleScroll = () => {
      // Background density
      setScrolled(window.scrollY > 20);

      // Section tracking
      const scrollPosition = window.scrollY + 100;
      for (const link of NAV_LINKS) {
        const sectionId = link.href.substring(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(sectionId);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Trigger initially
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownloadCV = () => {
    // Generate a professional alert/toast for the mock download
    alert("CV Download started (Mock action for Kimani Karaba - Fullstack Cloud Engineer)");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand / Logo */}
        <a href="#hero" className="flex items-center space-x-2 font-mono text-lg font-bold tracking-tight">
          <span className="text-gray-400">&lt;</span>
          <span className="text-white">KIMANI</span>
          <span className="text-accent-teal font-extrabold text-glow">.</span>
          <span className="text-white">KARABA</span>
          <span className="text-gray-400"> /&gt;</span>
        </a>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-mono text-xs tracking-wider uppercase transition-colors relative py-1 ${
                  isActive ? "text-[#00f5d4] font-medium" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00f5d4] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Download CV Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={handleDownloadCV}
            className="flex items-center space-x-2 bg-transparent hover:bg-[#00f5d4]/10 border border-[#00f5d4] hover:border-[#00f5d4] text-[#00f5d4] px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 rounded-sm hover:shadow-[0_0_15px_rgba(0,245,212,0.3)] cursor-pointer"
          >
            <Download size={14} className="stroke-[2.5]" />
            <span>Download CV</span>
          </button>
        </div>

        {/* Mobile Toggle Menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-400 hover:text-white transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0d0d0d] border-b border-white/5 absolute top-full left-0 right-0 w-full overflow-hidden shadow-2xl"
          >
            <nav className="flex flex-col px-6 py-6 space-y-4">
              {NAV_LINKS.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-mono text-sm tracking-wider uppercase transition-colors py-2 border-b border-white/5 ${
                      isActive ? "text-[#00f5d4] font-semibold pl-2 border-l-2 border-l-[#00f5d4]" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              {/* Mobile Download CV Action Button */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleDownloadCV();
                }}
                className="w-full flex justify-center items-center space-x-2 bg-[#00f5d4] hover:bg-[#00f5d4]/90 text-charcoal font-mono text-xs uppercase tracking-wider py-3 rounded-sm transition-colors cursor-pointer font-bold mt-2"
              >
                <Download size={14} className="stroke-[2.5]" />
                <span>Download CV</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
