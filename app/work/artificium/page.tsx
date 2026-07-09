'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';

// --- Shared Animation Configuration ---
const revealConfig = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: '-10%' },
  transition: {
    duration: 0.8,
    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  },
};

// --- Custom Parallax Components ---
const ParallaxSection = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['3%', '-3%']);

  return (
    <section ref={ref} className="relative w-full">
      <motion.div style={{ y }} className={className}>
        {children}
      </motion.div>
    </section>
  );
};

const ParallaxImage = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    // Changed image placeholder background to match the black aesthetic
    <div ref={ref} className={`relative overflow-hidden bg-white/5 ${className}`}>
      <motion.img
        style={{ y, scale: 1.1 }}
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
};

// --- Reusable Layout Component for Content Sections ---
const CaseStudySection = ({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div 
    {...revealConfig} 
    className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 py-16 border-t border-white/10 ${className}`}
  >
    <div className="md:col-span-3">
      <h3 className="font-mono text-xs uppercase tracking-widest text-white/40 sticky top-32">
        / {title}
      </h3>
    </div>
    <div className="md:col-span-9 md:col-start-4 max-w-4xl text-lg md:text-xl leading-relaxed text-white/80 font-sans">
      {children}
    </div>
  </motion.div>
);

export default function ArtificiumProject() {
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
    // Changed bg-[#0F1115] to bg-[#0B0B0B] to make it entirely black
    <main className="w-full bg-[#0B0B0B] text-white selection:bg-white selection:text-[#0B0B0B] min-h-[100dvh]">
      
      {/* --- NAVIGATION --- */}
      {/* Changed bg-[#0F1115]/70 to bg-[#0B0B0B]/70 */}
      <nav className="fixed left-0 top-0 z-50 flex w-full justify-between px-6 py-4 md:px-12 md:py-6 bg-[#0B0B0B]/70 backdrop-blur-md border-b border-white/5 transition-all font-mono">
        <Link href="/" className="text-sm uppercase tracking-widest text-white hover:text-white/60 transition-colors">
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

      {/* --- HERO SECTION --- */}
      <ParallaxSection className="pt-40 pb-12 px-6 md:px-12 w-full max-w-screen-2xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-[7vw] leading-[0.9] tracking-tighter uppercase mb-12"
        >
          Artificium: AI <br /> Collaboration For <br /> Creative Teams
        </motion.h1>

        {/* Hero Parallax Image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <ParallaxImage 
            src="/image_90edbf.jpg" 
            alt="Artificium Workspace UI" 
            className="w-full aspect-[16/9] md:aspect-[21/9]"
          />
        </motion.div>

        {/* Metadata Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-xs uppercase tracking-widest pb-8"
        >
          <div>
            <p className="text-white/40 mb-2">/ ROLE</p>
            <p>UI/UX Designer</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ DURATION</p>
            <p>3-4 Weeks</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ PLATFORM</p>
            <p>Desktop Web</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ TOOLS</p>
            <p>Figma • FigJam</p>
          </div>
        </motion.div>
      </ParallaxSection>

      {/* --- CONTENT SECTIONS --- */}
      <ParallaxSection className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto pb-32">
        
        <CaseStudySection title="Overview">
          <p className="mb-6">
            Artificium is an AI-powered collaborative workspace built for creative agencies, marketing teams, and content creators. 
          </p>
          <p>
            The platform combines AI chat, project collaboration, asset management, and image generation into a single unified workspace, drastically reducing the need to context-switch between multiple isolated tools.
          </p>
        </CaseStudySection>

        <CaseStudySection title="The Problem">
          <h4 className="font-display text-3xl mb-4 text-white">Fragmented workflows kill creativity.</h4>
          <p className="mb-6">
            Creative teams usually work across a disjointed stack of applications: Slack for communication, Notion for documentation, Midjourney for images, Google Drive for assets, and ChatGPT for writing.
          </p>
          <p>
            Switching between these tools slows down workflows, creates friction, and results in project information being fragmented across different ecosystems. Our goal was to design a unified workspace where users could generate content, manage assets, and collaborate effortlessly.
          </p>
        </CaseStudySection>

        {/* Mid-Case Study Full Bleed Image - Chat UI */}
        <motion.div {...revealConfig} className="w-full py-16">
          <ParallaxImage 
            src="/image_90ee04.jpg" 
            alt="Artificium Chat and Collaboration Interface" 
            className="w-full aspect-[4/3] md:aspect-video"
          />
          <p className="font-mono text-xs uppercase tracking-widest text-white/40 mt-4 text-center">
            / Intelligent conversation interface with integrated image generation
          </p>
        </motion.div>

        <CaseStudySection title="Key Features">
          <ul className="flex flex-col gap-6 font-mono text-sm">
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[120px]">/ AI CHAT</span>
              <span className="text-base font-sans text-white/80">Designed an intelligent conversation interface where users can brainstorm ideas, ask questions, and generate content without ever leaving the workspace.</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[120px]">/ PROMPT LIB</span>
              <span className="text-base font-sans text-white/80">A categorized library of ready-made prompts tailored for Marketing, Development, Social Media, Content Writing, and Product Design.</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[120px]">/ ASSETS</span>
              <span className="text-base font-sans text-white/80">A centralized location to manage images, documents, ideas, and generated content, making project resources instantly accessible.</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8">
              <span className="text-white/40 min-w-[120px]">/ TEAM SYNC</span>
              <span className="text-base font-sans text-white/80">Real-time collaborative chat experience supporting team discussions, AI responses, mentions, and media sharing.</span>
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection title="Design Decisions">
          <p className="mb-6">
            We embraced a strictly <strong>Dark Theme</strong> to reduce eye strain during long working sessions while creating a premium, modern appearance. 
          </p>
          <p className="mb-6">
            Instead of hiding AI behind complex menus, we implemented an <strong>AI-first Interface</strong>. The AI interaction is placed at the absolute center of the experience, establishing it as the primary workflow rather than an afterthought.
          </p>
          <p>
            Navigation and projects were grouped into a fixed left sidebar to minimize cognitive load, while content was organized into reusable, modular cards to improve scalability and visual consistency across the platform.
          </p>
        </CaseStudySection>

        <CaseStudySection title="Outcome">
          <p>
            Balancing a feature-rich dashboard while keeping the interface uncluttered was our biggest challenge. By relying on a minimal visual hierarchy, consistent spacing, and glassmorphism accents, we successfully delivered a scalable AI collaboration platform. It unifies communication, content creation, and asset management, ultimately resulting in a profoundly cleaner and more efficient creative experience.
          </p>
        </CaseStudySection>

      </ParallaxSection>

      {/* --- NEXT PROJECT CTA --- */}
      <ParallaxSection className="w-full flex justify-center py-32 border-t border-white/10">
        <Link 
          href="/work/felo"
          className="group flex flex-col items-center font-mono text-xs uppercase tracking-widest text-white hover:text-white/60 transition-colors"
        >
          <span className="mb-4 text-white/40">/ UP NEXT</span>
          <div className="rounded-full border border-white px-10 py-5 transition-all duration-500 group-hover:bg-white group-hover:text-[#0B0B0B]">
            VIEW NEXT PROJECT ↗
          </div>
        </Link>
      </ParallaxSection>

      {/* --- DARK FOOTER --- */}
      <section id="contact" className="w-full bg-[#0B0B0B] text-white flex flex-col justify-end pt-32 pb-12 px-6 md:px-12 border-t border-white/10">
        <motion.div {...revealConfig} className="flex flex-col items-center justify-center my-auto">
          <h2 className="text-center font-display text-6xl font-normal leading-[1.1] tracking-tighter text-white md:text-[8vw]">
            LET'S TALK,
            <br />
            <span className="normal-case tracking-tight">Craft ideas together</span>
          </h2>
          <p className="font-mono mt-12 max-w-md text-center text-xs uppercase leading-relaxed text-white/60">
            I'M ALWAYS UP FOR MEANINGFUL DESIGN CONVERSATIONS, COLLABORATIONS, OR
            JUST A HELLO.
          </p>
          <div className="mt-10">
            <a
              href="mailto:hello@harsh.com"
              className="font-mono inline-block rounded-full border border-white bg-transparent px-10 py-4 text-xs uppercase tracking-widest text-white transition-all duration-500 hover:bg-white hover:text-black"
            >
              HELLO@HARSH.COM
            </a>
          </div>
        </motion.div>

        <motion.div {...revealConfig} className="mt-32 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 font-mono text-xs uppercase text-white/60 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <a href="#" className="hover:text-white transition-colors">RESUME ↗</a>
            <a href="#" className="hover:text-white transition-colors">BEHANCE ↗</a>
            <a href="#" className="hover:text-white transition-colors">LINKEDIN ↗</a>
          </div>
          <div className="flex flex-col gap-2">
            <p>PRODUCT DESIGNER</p>
            <p>BASED IN BENGALURU, INDIA</p>
          </div>
          <div>
            <p>/LOCAL TIME: {time || '...'}</p>
          </div>
          <div className="md:text-right">
            <p>© 2026 HARSH K GUPTA</p>
          </div>
        </motion.div>
      </section>
    </main>
  );
}