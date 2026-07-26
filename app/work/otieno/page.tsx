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
          Otieno E-Commerce
        </motion.h1>

        {/* Hero Parallax Image - Amber Bottles */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <ParallaxImage 
            src="/images/projects/P2-2.png" 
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
        
        {/* Section 1: Problem */}
        <CaseStudySection title="Problem">
          <p className="mb-6">
            The brand needed an e-commerce experience that reflected its premium positioning while making product discovery simple and intuitive.
          </p>
          <p>
            The existing shopping journey lacked a clear content hierarchy, making it difficult for users to quickly understand product benefits, ingredients, and use cases. The objective was to create a modern shopping experience that balanced storytelling with conversion.
          </p>
        </CaseStudySection>

        {/* Section 2: Challenge */}
        <CaseStudySection title="Challenge">
          <p className="mb-6">
            Designing for beauty e-commerce requires balancing two priorities: creating an emotional brand experience while supporting efficient product discovery. 
          </p>
          <p>
            The challenge was to present educational content, product information, and purchasing actions in a way that felt effortless without overwhelming users or compromising the premium aesthetic.
          </p>
        </CaseStudySection>

        {/* Section 3: My Design Process (Kept from previous flow) */}
        <CaseStudySection title="My Design Process">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-mono text-xs uppercase tracking-widest mt-4">
            <div className="flex flex-col border-l border-white/20 pl-4 py-2">
              <span className="text-white mb-8">DISCOVER<br/><span className="text-white/40">PHASE(1)</span></span>
              <ul className="text-white/60 space-y-2">
                <li>CHALLENGES</li>
                <li>INTERVIEWS</li>
                <li>PRIMARY RESEARCH</li>
              </ul>
            </div>
            <div className="flex flex-col border-l border-white/20 pl-4 py-2">
              <span className="text-white mb-8">DEFINE<br/><span className="text-white/40">PHASE(2)</span></span>
              <ul className="text-white/60 space-y-2">
                <li>SYNTHESIZE INSIGHTS</li>
                <li>STRATEGY PLANNING</li>
                <li>USER JOURNEY</li>
              </ul>
            </div>
            <div className="flex flex-col border-l border-white/20 pl-4 py-2">
              <span className="text-white mb-8">DEVELOP<br/><span className="text-white/40">PHASE(3)</span></span>
              <ul className="text-white/60 space-y-2">
                <li>BRAINSTORM IDEAS</li>
                <li>DESIGNS ITERATIONS</li>
                <li>FEEDBACKS</li>
              </ul>
            </div>
            <div className="flex flex-col border-l border-white/20 pl-4 py-2">
              <span className="text-white mb-8">DELIVER<br/><span className="text-white/40">PHASE(4)</span></span>
              <ul className="text-white/60 space-y-2">
                <li>PROTOTYPE</li>
                <li>TESTING</li>
                <li>FINAL SOLUTION</li>
              </ul>
            </div>
          </div>
        </CaseStudySection>

        {/* Section 4: Research */}
        <CaseStudySection title="Research">
          <p className="mb-6">
            A competitive review of leading beauty and skincare brands was conducted to understand common UX patterns and user expectations. The research focused on homepage structure, product listing layouts, information hierarchy, navigation patterns, and trust-building elements.
          </p>
          <p>
            The findings showed that users primarily look for product benefits, key ingredients, pricing, and suitability before exploring detailed descriptions. These insights informed the content hierarchy across the entire experience.
          </p>
        </CaseStudySection>

        {/* Section 5: Brainstorming */}
        <CaseStudySection title="Brainstorming">
          <p className="mb-6">
            The initial exploration focused on defining the right balance between editorial storytelling and commerce. Multiple layout directions were explored to determine how users could transition naturally from learning about the brand to discovering products.
          </p>
          <p>
            The content was grouped into logical sections, unnecessary distractions were removed, and product information was progressively disclosed to reduce cognitive load while maintaining engagement throughout the browsing experience.
          </p>
        </CaseStudySection>

        {/* Mid-Case Study Full Bleed Image */}
        <motion.div {...revealConfig} className="w-full py-16">
          <ParallaxImage 
            src="/images/projects/P2-3.webp" 
            alt="Skincare Texture and Minimalism" 
            className="w-full aspect-[4/3] md:aspect-video grayscale hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>

        {/* Section 6: Design Strategy */}
        <CaseStudySection title="Design Strategy">
          <p className="mb-8">The design strategy centered around three core principles:</p>
          <ul className="flex flex-col gap-6 font-mono text-sm">
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[200px]">/ CLEAR INFO HIERARCHY</span>
              <span className="text-base font-sans text-white/80">Prioritize essential information such as product imagery, benefits, pricing, and calls-to-action to support faster decision-making.</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8 border-b border-white/5 pb-6">
              <span className="text-white/40 min-w-[200px]">/ GUIDED DISCOVERY</span>
              <span className="text-base font-sans text-white/80">Structure the experience to gradually introduce the brand before leading users toward featured collections and product exploration.</span>
            </li>
            <li className="flex flex-col md:flex-row gap-4 md:gap-8">
              <span className="text-white/40 min-w-[200px]">/ CONSISTENT UX</span>
              <span className="text-base font-sans text-white/80">Establish a unified design system with consistent spacing, typography, color usage, and reusable components to create a cohesive experience across all pages.</span>
            </li>
          </ul>
        </CaseStudySection>

        {/* Section 7: Design Iterations */}
        <CaseStudySection title="Design Iterations">
          <p className="mb-6">
            Several iterations were explored to refine the balance between visual storytelling and usability. Product cards were adjusted to improve readability, spacing was optimized to create a clearer visual hierarchy, and content density was reduced to make browsing feel more comfortable.
          </p>
          <p>
            Homepage sections were repeatedly refined to improve content flow, ensuring users could move naturally from brand messaging to product discovery without feeling interrupted or overwhelmed.
          </p>
        </CaseStudySection>

        {/* Two Horizontal Images */}
        <motion.div {...revealConfig} className="py-16 border-t border-white/10">
          <div className="flex flex-col gap-8">
            <ParallaxImage 
              src="/images/projects/P2-4.png" 
              alt="Design Iteration 1" 
              className="w-full aspect-[21/9] rounded-sm" 
            />
            <ParallaxImage 
              src="/images/projects/P2-5.png" 
              alt="Design Iteration 2" 
              className="w-full aspect-[21/9] rounded-sm" 
            />
          </div>
        </motion.div>

        {/* Section 8: Visual Direction */}
        <CaseStudySection title="Visual Direction">
          <p className="mb-6">
            The visual language draws inspiration from premium skincare packaging and natural ingredients. A warm earthy palette, refined typography, generous whitespace, and high-quality product imagery establish a calm, sophisticated aesthetic while keeping the products at the center of attention.
          </p>
          <p>
            The interface emphasizes simplicity and consistency, allowing the visual identity to reinforce trust without competing with the shopping experience.
          </p>
        </CaseStudySection>

        {/* Aesthetics Grid (Moved under Visual Direction for logical flow) */}
        <motion.div {...revealConfig} className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ParallaxImage src="/images/projects/P2-6.png" alt="Skincare Minimal 1" className="w-full aspect-[9/19] rounded-lg" />
            <div className="md:-translate-y-12">
               <ParallaxImage src="/images/projects/P2-7.png" alt="Skincare Minimal 2" className="w-full aspect-[9/19] rounded-lg" />
            </div>
            <ParallaxImage src="/images/projects/P2-8.png" alt="Skincare Minimal 3" className="w-full aspect-[9/19] rounded-lg" />
          </div>
        </motion.div>

        {/* Section 9: Impact */}
        <CaseStudySection title="Impact">
          <p className="mb-6">
            The final design delivers a premium, conversion-focused shopping experience that improves product discoverability through a clear information hierarchy and intuitive navigation. 
          </p>
          <p>
            By simplifying content presentation and reducing unnecessary friction, the interface enables users to explore products with greater confidence while reinforcing the brand's premium identity.
          </p>
        </CaseStudySection>

      </ParallaxSection>

      {/* --- NEXT PROJECT CTA --- */}
      <ParallaxSection className="w-full flex justify-center py-32 border-t border-white/10">
        <Link 
          href="/work/artificium"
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