import React from 'react';
import profileImage from 'figma:asset/profile_picture.jpg';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="About Me" />
        <div
          data-glow
          className="flex flex-col items-center gap-6 rounded-xl border border-hairline bg-panel p-5 sm:p-8 md:flex-row md:gap-10"
        >
          <img
            src={profileImage}
            alt="Hoang Pham"
            className="size-48 shrink-0 rounded-full border-2 border-signal/30 object-cover"
          />
          <p className="text-lg leading-relaxed text-body">
            I am an AI Engineer with hands-on experience building LLM-powered, cloud-native AI systems in enterprise environments. My work focuses on LLM orchestration and multi-agent architectures, alongside Python-based backend development. I am motivated by building real-world AI systems at scale, collaborating with cross-functional teams, and delivering advanced solutions into production.
          </p>
        </div>
      </div>
    </section>
  );
}
