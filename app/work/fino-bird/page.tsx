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

export default function FinoBirdProject() {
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
    // Base background is strictly #0B0B0B
    <main className="w-full bg-[#0B0B0B] text-white selection:bg-white selection:text-[#0B0B0B] min-h-[100dvh]">
      
      {/* --- NAVIGATION --- */}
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
          FinoBird: Real-Time <br /> Financial Market <br /> Updates
        </motion.h1>

        {/* Hero Parallax Image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <ParallaxImage 
            src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop" 
            alt="FinoBird Mobile Interface" 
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
            <p className="text-white/40 mb-2">/ TAGS</p>
            <p>Figma UI/UX</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ PLATFORM</p>
            <p>Mobile App</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ YEAR</p>
            <p>2024</p>
          </div>
        </motion.div>
      </ParallaxSection>

      {/* --- CONTENT SECTIONS --- */}
      <ParallaxSection className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto pb-32">
        
        <CaseStudySection title="Introduction">
          <p className="mb-6">
            FinoBird is a mobile application designed to provide users with real-time updates on financial markets, stocks, and other trading-related information[cite: 2].
          </p>
          <p>
            This case study will explore the design process of the FinoBird user interface (UI), focusing on the challenges and solutions implemented to create an informative and user-friendly experience[cite: 2].
          </p>
        </CaseStudySection>

        <CaseStudySection title="The Problem">
          <h4 className="font-display text-3xl mb-4 text-white">Complex data, overwhelming experiences.</h4>
          <p className="mb-6">
            The financial markets can be complex and overwhelming for new investors or those seeking quick updates on the go[cite: 2]. Traditional methods of staying informed, such as financial news websites or brokerage platforms, can be cluttered and time-consuming to navigate[cite: 2].
          </p>
          <p>
            FinoBird aims to address this gap by offering a streamlined and user-centric platform for staying informed about the markets[cite: 2].
          </p>
        </CaseStudySection>

        {/* Mid-Case Study Full Bleed Image */}
        <motion.div {...revealConfig} className="w-full py-16">
          <ParallaxImage 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
            alt="Mobile UI Design Process" 
            className="w-full aspect-[4/3] md:aspect-video grayscale hover:grayscale-0 transition-all duration-700"
          />
          <p className="font-mono text-xs uppercase tracking-widest text-white/40 mt-4 text-center">
            / Streamlining complex financial data into digestible UI components
          </p>
        </motion.div>

        <CaseStudySection title="Design Goals">
          <ul className="flex flex-col gap-6 font-mono text-sm">
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[150px]">/ CLARITY</span>
              <span className="text-base font-sans text-white/80">Present financial data and updates in a clear, concise, and easy-to-understand manner[cite: 2].</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[150px]">/ CUSTOMIZATION</span>
              <span className="text-base font-sans text-white/80">Allow users to personalize the app to their specific interests and investment goals[cite: 2].</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[150px]">/ ACCESSIBILITY</span>
              <span className="text-base font-sans text-white/80">Ensure the UI is accessible to users with varying levels of financial knowledge[cite: 2].</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8">
              <span className="text-white/40 min-w-[150px]">/ REAL-TIME</span>
              <span className="text-base font-sans text-white/80">Provide users with up-to-date information on markets, stocks, and other relevant news[cite: 2].</span>
            </li>
          </ul>
        </CaseStudySection>

        <CaseStudySection title="Design Solutions">
          <p className="mb-6">
            To achieve our design goals, we implemented several key features focused on usability and personalization:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-4">
            <li>
              <strong>Simple and Intuitive Interface:</strong> The FinoBird UI prioritizes a clean and clutter-free layout[cite: 2]. Easy-to-navigate menus and clear information hierarchy will allow users to find the information they need quickly[cite: 2].
            </li>
            <li>
              <strong>Personalized Watchlists:</strong> Users can create personalized watchlists to track specific stocks, indices, or market sectors[cite: 2].
            </li>
            <li>
              <strong>Push Notifications:</strong> Users can opt-in for push notifications for important market events, stock price movements, or breaking financial news[cite: 2].
            </li>
            <li>
              <strong>Financial Glossary:</strong> Integrate a built-in financial glossary to explain financial terms and concepts within the app, improving accessibility for new investors[cite: 2].
            </li>
          </ul>
        </CaseStudySection>

      </ParallaxSection>

      {/* --- NEXT PROJECT CTA --- */}
      <ParallaxSection className="w-full flex justify-center py-32 border-t border-white/10">
        <Link 
          href="/work/daddy-and-jones"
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