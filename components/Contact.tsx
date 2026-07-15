"use client";

import React, { useState } from "react";
import { CONTACT_DETAILS } from "@/lib/data";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, AlertTriangle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Custom SVG-based Github Icon component (Lucide-compatible)
const GithubIcon = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Contact() {
  // Controlled inputs state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  // Submit state handling
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = () => {
    // Basic validation check
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Please fill out all fields before submitting.");
      return;
    }
    
    if (!email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    // Simulate database/API latency
    setTimeout(() => {
      setIsSubmitting(false);
      setShowToast(true);
      
      // Clear inputs
      setName("");
      setEmail("");
      setMessage("");

      // Automatically dismiss success toast after 5s
      setTimeout(() => {
        setShowToast(false);
      }, 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0d0d0d] bg-grid-dots bg-[size:48px_48px]">
      {/* Editorial Decorative Grid Overlay */}
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-white/5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-mono text-xs uppercase tracking-widest text-[#00f5d4]">&lt; Section &gt;</span>
            <div className="h-[1px] w-8 bg-[#00f5d4]/40"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans uppercase">
            GET IN <span className="text-[#00f5d4] font-mono font-light">TOUCH</span>
          </h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="font-mono text-base font-bold text-white uppercase tracking-wider mb-4">
              COMMUNICATION CHANNELS
            </h3>
            
            <p className="text-sm text-gray-400 font-sans leading-relaxed select-none mb-8">
              Have an open role, an open-source project integration request, or a cloud orchestration optimization problem? Drop me a line directly.
            </p>

            {/* Email card */}
            <div className="bg-[#121212] border border-white/10 rounded-sm p-5 flex items-start space-x-4 hover:border-[#00f5d4]/30 transition-all group">
              <div className="p-3 bg-white/5 border border-white/5 rounded-sm text-[#00f5d4] group-hover:bg-[#00f5d4]/10 transition-all">
                <Mail size={18} />
              </div>
              <div>
                <span className="font-mono text-[9px] text-gray-500 uppercase block mb-1">EMAIL ADDRESS</span>
                <a href={`mailto:${CONTACT_DETAILS.email}`} className="text-sm font-mono text-white hover:text-[#00f5d4] transition-colors">
                  {CONTACT_DETAILS.email}
                </a>
              </div>
            </div>

            {/* Phone card */}
            <div className="bg-[#121212] border border-white/10 rounded-sm p-5 flex items-start space-x-4 hover:border-[#00f5d4]/30 transition-all group">
              <div className="p-3 bg-white/5 border border-white/5 rounded-sm text-[#00f5d4] group-hover:bg-[#00f5d4]/10 transition-all">
                <Phone size={18} />
              </div>
              <div>
                <span className="font-mono text-[9px] text-gray-500 uppercase block mb-1">PHONE NUMBER</span>
                <a href={`tel:${CONTACT_DETAILS.phone}`} className="text-sm font-mono text-white hover:text-[#00f5d4] transition-colors">
                  {CONTACT_DETAILS.phone}
                </a>
              </div>
            </div>

            {/* GitHub card */}
            <div className="bg-[#121212] border border-white/10 rounded-sm p-5 flex items-start space-x-4 hover:border-[#00f5d4]/30 transition-all group">
              <div className="p-3 bg-white/5 border border-white/5 rounded-sm text-[#00f5d4] group-hover:bg-[#00f5d4]/10 transition-all">
                <GithubIcon size={18} />
              </div>
              <div>
                <span className="font-mono text-[9px] text-gray-500 uppercase block mb-1">GITHUB PROFILE</span>
                <a href={CONTACT_DETAILS.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-white hover:text-[#00f5d4] transition-colors">
                  {CONTACT_DETAILS.github}
                </a>
              </div>
            </div>

            {/* Location card */}
            <div className="bg-[#121212] border border-white/10 rounded-sm p-5 flex items-start space-x-4 hover:border-[#00f5d4]/30 transition-all group">
              <div className="p-3 bg-white/5 border border-white/5 rounded-sm text-[#00f5d4] group-hover:bg-[#00f5d4]/10 transition-all">
                <MapPin size={18} />
              </div>
              <div>
                <span className="font-mono text-[9px] text-gray-500 uppercase block mb-1">CURRENT BASE</span>
                <span className="text-sm font-mono text-white">
                  {CONTACT_DETAILS.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Controlled Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-[#121212] border border-white/10 rounded-sm p-8 glow-card relative overflow-hidden"
          >
            {/* Top border accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#00f5d4]"></div>

            <h3 className="font-mono text-base font-bold text-white uppercase tracking-wider mb-6">
              SECURE SECURE_COMMS CHANNEL
            </h3>

            {/* Error Message display */}
            {errorMsg && (
              <div className="flex items-center space-x-2 bg-red-950/40 border border-red-500/20 text-red-400 p-3 rounded-sm text-xs font-mono mb-6">
                <AlertTriangle size={14} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Fields stack */}
            <div className="space-y-6">
              <div>
                <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block mb-2">
                  Sender Name / Identifier
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 text-white font-mono text-sm px-4 py-3 rounded-sm outline-none focus:border-[#00f5d4]/50 focus:bg-neutral-950 transition-all"
                  required
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block mb-2">
                  Sender Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/10 text-white font-mono text-sm px-4 py-3 rounded-sm outline-none focus:border-[#00f5d4]/50 focus:bg-neutral-950 transition-all"
                  required
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block mb-2">
                  Transmission Payload / Message
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="w-full bg-neutral-900 border border-white/10 text-white font-mono text-sm px-4 py-3 rounded-sm outline-none focus:border-[#00f5d4]/50 focus:bg-neutral-950 transition-all resize-none"
                  required
                />
              </div>

              {/* Submit Trigger Action */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full flex justify-center items-center space-x-2 bg-[#00f5d4] hover:bg-[#00f5d4]/90 disabled:bg-[#00f5d4]/50 disabled:cursor-not-allowed text-charcoal font-mono text-xs uppercase tracking-wider font-bold py-4 rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,245,212,0.3)] cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>Transmitting Payload...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Success Toast Alert Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#121212] border border-[#00f5d4]/40 rounded-sm p-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-sm flex items-start space-x-3.5"
          >
            <div className="text-[#00f5d4] shrink-0 mt-0.5">
              <CheckCircle size={20} className="fill-[#00f5d4]/10" />
            </div>
            
            <div className="flex-1">
              <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-1">
                TRANSMISSION COMPLETE
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans select-none">
                Message successfully routed! Kimani will review the data packet and reply shortly.
              </p>
            </div>

            <button
              onClick={() => setShowToast(false)}
              className="text-gray-500 hover:text-white transition-colors ml-2"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
