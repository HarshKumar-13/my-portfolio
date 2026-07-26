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

// 2. Parallax Section Wrapper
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
    link: 'https://dj-seven-hazel.vercel.app/',
  },
  {
    title: 'Otieno',
    category: '/UI/UX & CRO',
    year: '2026',
    desc: 'Beauty E-Commerce Homepage & CRO Strategy',
    colSpan: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
    img: 'images/projects/P2-1.png',
    link: '/work/otieno',
  },
  {
    title: 'Artificium',
    category: '/AI WORKSPACE',
    year: '2026',
    desc: 'AI Collaboration Platform for Creative Teams',
    colSpan: 'md:col-span-8',
    aspect: 'aspect-[4/3]',
    img: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2070&auto=format&fit=crop',
    link: '/work/artificium',
  },
  {
    title: 'FinoBird',
    category: '/FINTECH',
    year: '2024',
    desc: 'Mobile application for real-time financial updates',
    colSpan: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
    img: 'images/projects/P4-1.png',
    link: '/work/finobird',
  },
];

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
      <Link href={project.link || '#'} className="group block w-full">
        <div
          data-cursor="project"
          ref={ref}
          className={`relative w-full overflow-hidden ${project.aspect} bg-white/5`}
        >
          <motion.img
            style={{ y, scale: 1.05 }}
            src={project.img}
            alt={project.title}
            className="absolute h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-100"
          />
        </div>
        <div className="flex w-full justify-between items-start pt-4 font-mono">
          <div>
            <h3 className="font-display text-3xl tracking-tight text-white transition-opacity duration-300 group-hover:opacity-60">
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-white/40 uppercase">
              {project.category} <br /> <span className="text-white/60">{project.desc}</span>
            </p>
          </div>
          <span className="text-xs text-white/40">{project.year}</span>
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
    <main className="w-full bg-[#0B0B0B] text-white selection:bg-white selection:text-black">
      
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

      {/* --- WORK IN PROGRESS PILL --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full border border-white/10 bg-[#0B0B0B]/80 backdrop-blur-md px-5 py-2.5 shadow-2xl"
      >
        <div className="relative flex h-2 w-2 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white"></span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/80">
          Work in progress, stay tuned
        </span>
      </motion.div>

      {/* --- HERO SECTION --- */}
      <section className="flex h-[100dvh] w-full flex-col justify-between pt-28 pb-8 px-6 md:px-12 overflow-hidden">
        
        {/* Top Right: Location Block */}
        <div className="flex w-full justify-end font-mono">
          <div className="text-right text-xs uppercase text-white/40">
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
                className="font-display text-5xl md:text-7xl tracking-tighter text-white"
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
                <div className="mb-2 font-mono text-sm uppercase tracking-widest text-white/40 text-center w-full">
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
                  className="font-display text-[14vw] leading-[0.85] tracking-tighter text-white md:text-[11vw] text-center w-full"
                >
                  <Typewriter
                    onInit={(typewriter) => {
                      typewriter.pauseFor(800).typeString('HARSH K. GUPTA').start();
                    }}
                    options={{ cursor: '', delay: 50 }}
                  />
                </div>

                {/* Subtext */}
                <div className="mt-4 font-mono flex w-full justify-between text-xs uppercase tracking-widest text-white/40">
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

        {/* Bottom Links */}
        <div className="flex w-full justify-between font-mono text-xs uppercase tracking-widest text-white">
          <a href="#" className="hover:text-white/60 transition-colors">
            RESUME ↗
          </a>
          <a href="https://github.com/HarshKumar-13" className="hover:text-white/60 transition-colors">
            GITHUB ↗
          </a>
          <a href="https://www.linkedin.com/in/harsh-k-gupta/" className="hover:text-white/60 transition-colors">
            LINKEDIN ↗
          </a>
        </div>
      </section>

      {/* --- BRIEF SECTION --- */}
      <ParallaxSection className="w-full min-h-screen flex flex-col justify-center py-32 px-6 md:px-12">
        <motion.div {...revealConfig}>
          <p className="font-mono text-sm uppercase tracking-widest text-white/40 mb-6">
            I CREATE EXPERIENCES THAT
          </p>
          <TypewriterOnScroll
            className="font-display text-5xl font-normal leading-[1.1] tracking-tight text-white md:text-[7vw] w-full"
            htmlString="blend design, strategy, and a suspicious amount of coffee."
            delay={30}
          />
        </motion.div>
      </ParallaxSection>

      {/* --- PROJECTS GRID --- */}
      <ParallaxSection className="w-full min-h-screen py-32 px-6 md:px-12">
        <motion.div {...revealConfig} className="flex w-full justify-between pb-20 font-mono">
          <h2 className="text-xl uppercase text-white">/PROJECTS</h2>
          <p className="max-w-xs text-right text-xs uppercase text-white/40">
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
      <ParallaxSection className="w-full min-h-screen flex flex-col justify-center py-32 px-6 md:px-12">
        <motion.div {...revealConfig} className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-2 font-mono">
            <h2 className="text-xl uppercase text-white">/ME</h2>
          </div>
          <div className="md:col-span-10">
            <TypewriterOnScroll
              className="font-display text-4xl font-normal leading-[1.1] tracking-tight text-white md:text-[4.5vw]"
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
                className="font-mono inline-block rounded-full border border-white bg-transparent px-8 py-4 text-xs uppercase tracking-widest text-white transition-all duration-500 hover:bg-white hover:text-black"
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
          <h2 className="text-center font-display text-6xl font-normal leading-[1.1] tracking-tighter text-white md:text-[8vw]">
            LET'S TALK,
            <br />
            <span className="normal-case tracking-tight">Craft ideas together</span>
          </h2>
          <p className="font-mono mt-12 max-w-md text-center text-xs uppercase leading-relaxed text-white/40">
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

        <motion.div
          {...revealConfig}
          className="mt-20 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 font-mono text-xs uppercase text-white/40 md:grid-cols-4"
        >
          <div className="flex flex-col gap-2">
            <a href="#" className="hover:text-white transition-colors">
              RESUME ↗
            </a>
            <a href="#" className="hover:text-white transition-colors">
              BEHANCE ↗
            </a>
            <a href="#" className="hover:text-white transition-colors">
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