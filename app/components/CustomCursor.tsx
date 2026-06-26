'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const CustomCursor = () => {
  const [cursorVariant, setCursorVariant] = useState<'default' | 'link' | 'project'>('default');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('[data-cursor="project"]')) {
        setCursorVariant('project');
      } else if (target.closest('a') || target.closest('button')) {
        setCursorVariant('link');
      } else {
        setCursorVariant('default');
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      width: 16,
      height: 16,
      backgroundColor: '#FFFFFF',
      mixBlendMode: 'difference' as const,
      x: '-50%',
      y: '-50%',
      scale: 1,
    },
    link: {
      width: 16,
      height: 16,
      backgroundColor: '#FFFFFF',
      mixBlendMode: 'difference' as const,
      x: '-50%',
      y: '-50%',
      scale: 3.5, 
    },
    project: {
      width: 72,
      height: 72,
      backgroundColor: '#F5F5F7',
      mixBlendMode: 'normal' as const,
      x: '-50%',
      y: '-50%',
      scale: 1,
    },
  };

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex items-center justify-center rounded-full"
      style={{ x: cursorX, y: cursorY }}
      variants={variants}
      animate={cursorVariant}
      transition={{ type: 'tween', ease: 'backOut', duration: 0.3 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0, rotate: -45 }}
        animate={{
          opacity: cursorVariant === 'project' ? 1 : 0,
          scale: cursorVariant === 'project' ? 1 : 0,
          rotate: cursorVariant === 'project' ? 0 : -45, 
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex h-full w-full items-center justify-center text-[#0B0B0B]"
      >
        <ArrowUpRight strokeWidth={1} size={36} />
      </motion.div>
    </motion.div>
  );
};