import React from 'react';
import { motion } from 'motion/react';

/** Vertical line for a timeline: left edge on phones, centered from `md` up. */
export function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative space-y-8 md:space-y-12">
      <div
        aria-hidden="true"
        className="absolute left-2 h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-grad-1 via-grad-2 to-grad-3 md:left-1/2"
      />
      {children}
    </div>
  );
}

/** One card. Full width beside the line on phones, alternating sides from `md` up. */
export function TimelineItem({ side, children }: { side: 'left' | 'right'; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true, amount: 0.1 }}
      className="relative flex items-center pl-8 md:pl-0"
    >
      <div
        aria-hidden="true"
        className="absolute left-2 z-10 size-4 -translate-x-1/2 rounded-full border-4 border-page bg-signal md:left-1/2"
      />
      <div
        data-glow
        className={`w-full min-w-0 rounded-lg border border-hairline bg-panel p-5 md:w-5/12 md:p-6 ${
          side === 'left' ? 'md:mr-auto' : 'md:ml-auto'
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
