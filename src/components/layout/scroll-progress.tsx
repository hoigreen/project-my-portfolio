'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/** Thin vertical bar on the right edge that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleY }}
      className="bg-primary fixed top-0 right-0 bottom-0 z-50 w-1 origin-top"
    />
  );
}
