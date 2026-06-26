'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ContactPage() {
  const [time, setTime] = useState<string>('');

  // Live clock for Bengaluru
  useEffect(() => {
    const updateTime = () => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="w-full min-h-[100dvh] flex flex-col bg-[#0B0B0B] text-white selection:bg-white selection:text-black">
      
      {/* --- NAVIGATION --- */}
      {/* Added font-mono to navigation to match the secondary font aesthetic */}
      <nav className="fixed left-0 top-0 z-50 flex w-full justify-between px-6 py-4 md:px-12 md:py-6 bg-[#0B0B0B]/70 backdrop-blur-md border-b border-white/5 transition-all font-mono">
        <Link href="/" className="text-sm uppercase tracking-widest text-white">
          /HARSH
        </Link>
        <div className="flex gap-8 text-sm uppercase tracking-widest text-white">
          <Link href="/story" className="hover:text-white/60 transition-colors">
            MY STORY ↗
          </Link>
          <Link href="/contact" className="hover:text-white/60 transition-colors">
            LET'S TALK ↗
          </Link>
        </div>
      </nav>

      {/* --- CONTENT SECTION --- */}
      <section className="flex flex-1 flex-col justify-between px-6 md:px-12 pt-32 pb-8 w-full max-w-screen-2xl mx-auto">
        
        {/* Top Split: Title (Left) and Form (Right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12 w-full mt-auto mb-16">
          
          {/* Left Column: Big Typography */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 flex flex-col justify-center"
          >
            <h1 className="font-display text-6xl md:text-[8vw] leading-[0.9] tracking-tighter mb-8">
              LET'S START
              <br />
              <span className="text-white/40">A PROJECT</span>
            </h1>
            <p className="font-mono text-sm uppercase tracking-widest text-white/60 max-w-md leading-relaxed">
              I'm always up for meaningful design conversations, freelance collaborations, or just a hello. Drop me a line and I'll get back to you.
            </p>
          </motion.div>

          {/* Right Column: Minimalist Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 flex flex-col justify-center"
          >
            <form className="flex flex-col gap-8 font-mono w-full max-w-lg md:ml-auto">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-white/40">/ 01. What's your name?</label>
                <input 
                  type="text" 
                  id="name"
                  placeholder="John Doe *" 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-white focus:outline-none transition-colors placeholder:text-white/20"
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-white/40">/ 02. What's your email?</label>
                <input 
                  type="email" 
                  id="email"
                  placeholder="john@doe.com *" 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-white focus:outline-none transition-colors placeholder:text-white/20"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-white/40">/ 03. Your message</label>
                <textarea 
                  id="message"
                  placeholder="Hello Harsh, I'd like to talk about... *" 
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-white focus:outline-none transition-colors placeholder:text-white/20 resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="self-start mt-4 rounded-full border border-white bg-transparent px-8 py-4 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500"
              >
                SEND MESSAGE ↗
              </button>

            </form>
          </motion.div>
        </div>

        {/* Bottom Horizontal Links */}
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/10 pt-8 mt-auto"
        >
          <div className="flex flex-col md:flex-row justify-between gap-8 font-mono text-xs uppercase tracking-widest text-white/60">
            
            {/* Email Block */}
            <div className="flex flex-col gap-2">
              <span className="text-white/40">/ EMAIL</span>
              <a href="mailto:hello@harsh.com" className="hover:text-white transition-colors">hello@harsh.com ↗</a>
            </div>

            {/* Socials Block */}
            <div className="flex flex-col gap-2">
              <span className="text-white/40">/ SOCIALS</span>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">LinkedIn ↗</a>
                <a href="#" className="hover:text-white transition-colors">Behance ↗</a>
                <a href="#" className="hover:text-white transition-colors">Twitter/X ↗</a>
              </div>
            </div>

            {/* Location Block */}
            <div className="flex flex-col gap-2">
              <span className="text-white/40">/ BASED IN</span>
              <span className="text-white">Bengaluru, India</span>
            </div>

            {/* Local Time Block */}
            <div className="flex flex-col gap-2 md:text-right">
              <span className="text-white/40">/ LOCAL TIME</span>
              <span className="text-white">{time || '...'}</span>
            </div>

          </div>
        </motion.div>

      </section>
    </main>
  );
}