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

/** Logo beside the title, organization and dates. The logo sits on white so it reads in both themes. */
export function TimelineHeader({
  logo,
  title,
  organization,
  period,
  children,
}: {
  logo: string;
  title: string;
  organization: string;
  period: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-14 w-24 shrink-0 items-center justify-center rounded-md border border-hairline bg-white p-1.5 sm:h-16 sm:w-28 sm:p-2">
        {/* The organization is named right beside it */}
        <img src={logo} alt="" className="size-full object-contain" />
      </div>
      <div className="min-w-0">
        <h3 className="text-xl leading-snug font-bold text-heading">{title}</h3>
        <p className="text-signal">{organization}</p>
        <p className="mt-1 text-sm text-violet-ink">{period}</p>
        {children}
      </div>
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
        className={`w-full min-w-0 rounded-lg border border-hairline bg-panel p-5 md:w-[calc(50%-2rem)] md:p-6 ${
          side === 'left' ? 'md:mr-auto' : 'md:ml-auto'
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}
