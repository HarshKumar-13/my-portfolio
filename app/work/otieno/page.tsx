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

export default function OtienoProject() {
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
    <main className="w-full bg-[#0B0B0B] text-white selection:bg-white selection:text-black min-h-[100dvh]">
      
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
          Otieno E-Commerce <br /> Beauty Homepage & <br /> CRO Strategy
        </motion.h1>

        {/* Hero Parallax Image - Amber Bottles */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <ParallaxImage 
            src="/images/projects/P2-1.png" 
            alt="Otieno Amber Bottles Hero" 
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
            <p className="text-white/40 mb-2">/ CLIENT</p>
            <p>Otieno</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ ROLE</p>
            <p>UI/UX Designer</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ FOCUS</p>
            <p>E-Commerce & CRO</p>
          </div>
          <div>
            <p className="text-white/40 mb-2">/ YEAR</p>
            <p>2026</p>
          </div>
        </motion.div>
      </ParallaxSection>

      {/* --- CONTENT SECTIONS --- */}
      <ParallaxSection className="px-6 md:px-12 w-full max-w-screen-2xl mx-auto pb-32">
        
        <CaseStudySection title="The Objective">
          <p className="mb-6">
            The primary goal was to design a highly engaging homepage for an e-commerce beauty brand with a strict focus on Conversion Rate Optimization (CRO). 
          </p>
          <p>
            The strategy revolved around highlighting their hero product—the All-in-One Hair Oil—while creating a seamless, trustworthy browsing experience that gently pushes users toward discovery and purchase without feeling overly promotional.
          </p>
        </CaseStudySection>

        <CaseStudySection title="Hero & Discovery">
          <h4 className="font-display text-3xl mb-4 text-white">"Glow Naturally with Our All-in-One Hair Oil."</h4>
          <p className="mb-6">
            The first impression is critical for conversion. We utilized a visually rich, dark-themed background paired with amber glass bottles to establish a premium, natural aesthetic. 
          </p>
          <ul className="flex flex-col gap-4 font-mono text-sm">
            <li className="flex gap-4">
              <span className="text-white/40">01.</span>
              <span><strong>Immediate Focus:</strong> Putting the flagship product front and center reduces cognitive load and directs user attention immediately.</span>
            </li>
            <li className="flex gap-4">
              <span className="text-white/40">02.</span>
              <span><strong>Scannability:</strong> Further down the page, product listings were designed for high visibility and price transparency, making comparison effortless.</span>
            </li>
          </ul>
        </CaseStudySection>

        {/* Mid-Case Study Full Bleed Image */}
        <motion.div {...revealConfig} className="w-full py-16">
          <ParallaxImage 
            src="/images/projects/P2-3.png" 
            alt="Skincare Texture and Minimalism" 
            className="w-full aspect-[4/3] md:aspect-video grayscale hover:grayscale-0 transition-all duration-700"
          />
          <p className="font-mono text-xs uppercase tracking-widest text-white/40 mt-4 text-center">
            / Highlighting clean formulations and sustainable sourcing
          </p>
        </motion.div>

        <CaseStudySection title="Building Trust">
          <p className="mb-6">
            A beautiful site isn't enough; users need to trust the products touching their skin. We designed a dedicated "Brand Philosophy" section utilizing soft serif typography to communicate key USPs: Clean Formulations, Always Vegan, Made in India, and Dermatologically Tested.
          </p>
          <p>
            By clearly addressing buyer objections upfront and appealing to conscious consumers, we significantly strengthened brand identity and improved conversion intent. This was backed by a dedicated testimonial section utilizing real user imagery to provide vital social proof.
          </p>
        </CaseStudySection>

        {/* Aesthetics Grid */}
        <motion.div {...revealConfig} className="py-16 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ParallaxImage src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=1974&auto=format&fit=crop" alt="Skincare Minimal 1" className="w-full aspect-[9/19] rounded-lg" />
            <div className="md:-translate-y-12">
               <ParallaxImage src="https://images.unsplash.com/photo-1615397323758-1f19c9e88419?q=80&w=1974&auto=format&fit=crop" alt="Skincare Minimal 2" className="w-full aspect-[9/19] rounded-lg" />
            </div>
            <ParallaxImage src="https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1976&auto=format&fit=crop" alt="Skincare Minimal 3" className="w-full aspect-[9/19] rounded-lg" />
          </div>
        </motion.div>

      </ParallaxSection>

      {/* --- NEXT PROJECT CTA --- */}
      <ParallaxSection className="w-full flex justify-center py-32 border-t border-white/10">
        <Link 
          href="/work/cashfree"
          className="group flex flex-col items-center font-mono text-xs uppercase tracking-widest text-white hover:text-white/60 transition-colors"
        >
          <span className="mb-4 text-white/40">/ UP NEXT</span>
          <div className="rounded-full border border-white px-10 py-5 transition-all duration-500 group-hover:bg-white group-hover:text-black">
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