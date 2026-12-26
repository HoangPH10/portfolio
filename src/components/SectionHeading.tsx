import React from 'react';

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="bg-gradient-to-r from-grad-1 to-grad-2 bg-clip-text pb-1 text-4xl leading-tight font-bold text-transparent md:text-5xl md:leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-lg text-subtle">{subtitle}</p>}
    </div>
  );
}
