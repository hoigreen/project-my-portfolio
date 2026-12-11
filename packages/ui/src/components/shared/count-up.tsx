'use client';

import { animate, useInView } from 'motion/react';
import { useEffect, useRef } from 'react';

interface CountUpProps {
  to: number;
  delay?: number;
  duration?: number;
}

/** Counts from 0 to `to` once the number scrolls into view. */
export function CountUp({ to, delay = 1, duration = 4 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;

    const controls = animate(0, to, {
      delay,
      duration,
      ease: 'easeOut',
      onUpdate: (value) => {
        node.textContent = Math.round(value).toString();
      },
    });

    return () => controls.stop();
  }, [inView, to, delay, duration]);

  return <span ref={ref}>0</span>;
}
