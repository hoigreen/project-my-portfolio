'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

/** Re-mounts on every navigation, giving each page a short fade-in. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ease: 'linear', delay: 0.15, duration: 0.4 }}>
      {children}
    </motion.div>
  );
}
