'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Typewriter from 'typewriter-effect';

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

// --- Custom Components for Advanced Scroll Effects ---

// 1. Typewriter that replays on scroll without causing layout jumps
const TypewriterOnScroll = ({
  htmlString,
  delay = 40,
  className,
}: {
  htmlString: string;
  delay?: number;
  className?: string;
}) => {
  const [inView, setInView] = useState(false);
  return (
    <motion.div
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      viewport={{ margin: '-20%' }}
      className={`relative w-full ${className}`}
    >
      <div
        className="opacity-0 select-none pointer-events-none"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: htmlString }}
      />
      <div className="absolute top-0 left-0 w-full">
        {inView && (
          <Typewriter
            options={{ cursor: '', delay }}
            onInit={(typewriter) => {
              typewriter.typeString(htmlString).start();
            }}
          />
        )}
      </div>
    </motion.div>
  );
};

// 2. Parallax Section Wrapper (FIXED)
// The wrapper now acts only as the scroll target. 
// All height and flex properties are applied directly to the animated motion.div so children map correctly to the edges.
const ParallaxSection = ({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['3%', '-3%']);

  return (
    <section id={id} ref={ref} className="relative w-full">
      <motion.div style={{ y }} className={className}>
        {children}
      </motion.div>
    </section>
  );
};

// --- Project Data ---
const projects = [
  {
    title: 'Daddy and jones',
    category: '/E-COMMERCE',
    year: '2026',
    desc: '3D Footwear Configurator & Next.js Implementation',
    colSpan: 'md:col-span-8',
    aspect: 'aspect-[4/3]',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Little ville',
    category: '/MOTION',
    year: '2026',
    desc: 'Digital Content & Animated Campaigns',
    colSpan: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
    img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Cashfree',
    category: '/FINTECH',
    year: '2026',
    desc: 'International Payment Gateway Logic',
    colSpan: 'md:col-span-8',
    aspect: 'aspect-[4/3]',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Dcb neo',
    category: '/FINTECH',
    year: '2025',
    desc: 'Credit Card Launch Campaign',
    colSpan: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
    img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop',
    link: '/work/felo',
  },
];

// --- Project Card Component with Inner Parallax ---
// --- Project Card Component with Inner Parallax ---
const ProjectCard = ({ project }: { project: any }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <motion.div {...revealConfig} className={`flex flex-col gap-4 ${project.colSpan}`}>
      {/* Wrapped the entire card in a Next.js Link */}
      <Link href={project.link || '#'} className="group block w-full">
        <div
          data-cursor="project"
          ref={ref}
          className={`relative w-full overflow-hidden ${project.aspect} bg-muted/20`}
        >
          <motion.img
            style={{ y, scale: 1.05 }}
            src={project.img}
            alt={project.title}
            // Added group-hover to trigger the scale effect when hovering anywhere on the card
            className="absolute h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-100"
          />
        </div>
        <div className="flex w-full justify-between items-start pt-4">
          <div>
            <h3 className="font-display text-3xl tracking-tight text-foreground transition-opacity duration-300 group-hover:opacity-60">
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-muted uppercase">
              {project.category} <br /> {project.desc}
            </p>
          </div>
          <span className="text-xs text-muted">{project.year}</span>
        </div>
      </Link>
    </motion.div>
  );
};
// --- Main Page Component ---
export default function Home() {
  const [time, setTime] = useState<string>('');
  const [showIntro, setShowIntro] = useState(true);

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
    <main className="w-full">
      {/* --- NAVIGATION --- */}
      <nav className="fixed left-0 top-0 z-50 flex w-full justify-between px-6 py-4 md:px-12 md:py-6 bg-[#0B0B0B]/70 backdrop-blur-md border-b border-white/5 transition-all">
        <Link href="/" className="text-sm uppercase tracking-widest text-foreground">
          /HARSH
        </Link>
        <div className="flex gap-8 text-sm uppercase tracking-widest text-foreground">
          <Link href="/story" className="hover:text-muted transition-colors">
            MY STORY ↗
          </Link>
          <Link href="/contact" className="hover:text-muted transition-colors">
            LET'S TALK ↗
          </Link>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      {/* Using a standard section instead of ParallaxSection to prevent the y-transform from pushing the bottom out of bounds, and h-[100dvh] to strictly lock the viewport height. */}
      <section className="flex h-[100dvh] w-full flex-col justify-between pt-28 pb-8 px-6 md:px-12 overflow-hidden">
        
        {/* Top Right: Location Block */}
        <div className="flex w-full justify-end">
          <div className="text-right text-xs uppercase text-muted">
            <p>BASED IN BENGALURU, INDIA</p>
            <p className="mt-2">/LOCAL TIME: {time || '...'}</p>
          </div>
        </div>

        {/* Center: Main Titles */}
        <div className="flex w-full flex-col items-center justify-center my-auto">
          <AnimatePresence mode="wait">
            {showIntro ? (
              <motion.div
                key="greeting-sequence"
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="font-display text-5xl md:text-7xl tracking-tighter text-foreground"
              >
                <Typewriter
                  onInit={(typewriter) => {
                    typewriter
                      .typeString('Hello')
                      .pauseFor(300)
                      .deleteAll(30)
                      .typeString('Namaste')
                      .pauseFor(300)
                      .deleteAll(30)
                      .typeString('Bonjour')
                      .pauseFor(300)
                      .deleteAll(30)
                      .typeString('Ciao')
                      .pauseFor(300)
                      .deleteAll(30)
                      .typeString('Konnichiwa')
                      .pauseFor(400)
                      .deleteAll(30)
                      .callFunction(() => setShowIntro(false))
                      .start();
                  }}
                  options={{ cursor: '', delay: 50 }}
                />
              </motion.div>
            ) : (
              <motion.div
                key="main-hero"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                className="flex w-full flex-col items-center"
              >
                {/* Intro Line */}
                <div className="mb-2 text-sm uppercase tracking-widest text-muted text-center w-full">
                  <Typewriter
                    onInit={(typewriter) => {
                      typewriter.pauseFor(300).typeString('Hii, This is').start();
                    }}
                    options={{ cursor: '', delay: 40 }}
                  />
                </div>

                {/* Main Name */}
                <div
                  role="heading"
                  aria-level={1}
                  className="font-display text-[14vw] leading-[0.85] tracking-tighter text-foreground md:text-[11vw] text-center w-full"
                >
                  <Typewriter
                    onInit={(typewriter) => {
                      typewriter.pauseFor(800).typeString('HARSH K. GUPTA').start();
                    }}
                    options={{ cursor: '', delay: 50 }}
                  />
                </div>

                {/* Subtext perfectly mapped to the edges of the parent container */}
                <div className="mt-4 flex w-full justify-between text-xs uppercase tracking-widest text-muted">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 0.8 }}
                  >
                    UI/UX DESIGNER & DEVELOPER
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 0.8 }}
                  >
                    CRAFTING SINCE 2 YEARS
                  </motion.span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom: Links locked precisely to the bottom of the section */}
        <div className="flex w-full justify-between text-xs uppercase tracking-widest text-foreground">
          <a href="#" className="hover:text-muted transition-colors">
            RESUME ↗
          </a>
          <a href="#" className="hover:text-muted transition-colors">
            BEHANCE ↗
          </a>
          <a href="#" className="hover:text-muted transition-colors">
            LINKEDIN ↗
          </a>
        </div>
      </section>

      {/* --- BRIEF SECTION --- */}
      {/* --- BRIEF SECTION --- */}
      <ParallaxSection className="w-full min-h-screen flex flex-col justify-center py-32 px-6 md:px-12">
        <motion.div {...revealConfig}>
          <p className="text-sm uppercase tracking-widest text-muted mb-6">
            I CREATE EXPERIENCES THAT
          </p>
          <TypewriterOnScroll
            // Removed max-w-5xl and added w-full. The text will now scale with md:text-[7vw] across the whole screen.
            className="font-display text-5xl font-normal leading-[1.1] tracking-tight text-foreground md:text-[7vw] w-full"
            htmlString="blend design, strategy, and a suspicious amount of coffee."
            delay={30}
          />
        </motion.div>
      </ParallaxSection>

      {/* --- PROJECTS GRID --- */}
      <ParallaxSection className="w-full min-h-screen py-32 px-6 md:px-12">
        <motion.div {...revealConfig} className="flex w-full justify-between pb-20">
          <h2 className="text-xl uppercase text-foreground">/PROJECTS</h2>
          <p className="max-w-xs text-right text-xs uppercase text-muted">
            THINGS I MADE, BROKE, FIXED, LEARNED FROM, AND SOMEHOW LAUNCHED.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-y-32">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </ParallaxSection>

      {/* --- ME SECTION --- */}
      {/* --- ME SECTION --- */}
      <ParallaxSection className="w-full min-h-screen flex flex-col justify-center py-32 px-6 md:px-12">
        <motion.div {...revealConfig} className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-2">
            <h2 className="text-xl uppercase text-foreground">/ME</h2>
          </div>
          <div className="md:col-span-10">
            <TypewriterOnScroll
              // Reduced from 5.5vw to 4.5vw to scale the text down slightly
              className="font-display text-4xl font-normal leading-[1.1] tracking-tight text-foreground md:text-[4.5vw]"
              htmlString="I craft with a blend of minimalism and play turning design challenges into clarity and delivering functional ✦ delightful experiences."
              delay={20}
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="mt-16"
            >
              <Link
                href="/story"
                className="inline-block rounded-full border border-foreground bg-transparent px-8 py-4 text-xs uppercase tracking-widest text-foreground transition-all duration-500 hover:bg-foreground hover:text-background"
              >
                MORE ABOUT ME :)
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </ParallaxSection>

      {/* --- FOOTER SECTION --- */}
      <ParallaxSection id="contact" className="w-full min-h-screen flex flex-col justify-end pt-32 pb-12 px-6 md:px-12">
        <motion.div {...revealConfig} className="flex flex-col items-center justify-center my-auto">
          <h2 className="text-center font-display text-6xl font-normal leading-[1.1] tracking-tighter text-foreground md:text-[8vw]">
            LET'S TALK,
            <br />
            <span className="normal-case tracking-tight">Craft ideas together</span>
          </h2>
          <p className="mt-12 max-w-md text-center text-xs uppercase leading-relaxed text-muted">
            I'M ALWAYS UP FOR MEANINGFUL DESIGN CONVERSATIONS, COLLABORATIONS, OR
            JUST A HELLO.
          </p>
          <div className="mt-10">
            <a
              href="mailto:harshkg0813@gmail.com"
              className="inline-block rounded-full border border-foreground bg-transparent px-10 py-4 text-xs uppercase tracking-widest text-foreground transition-all duration-500 hover:bg-foreground hover:text-background"
            >
              HARSHKG0813@gmail.com
            </a>
          </div>
        </motion.div>

        <motion.div
          {...revealConfig}
          className="mt-20 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 text-xs uppercase text-muted md:grid-cols-4"
        >
          <div className="flex flex-col gap-2">
            <a href="#" className="hover:text-foreground transition-colors">
              RESUME ↗
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              BEHANCE ↗
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              LINKEDIN ↗
            </a>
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
      </ParallaxSection>
    </main>
  );
}