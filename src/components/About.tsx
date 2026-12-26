import React from 'react';
import profileImage from 'figma:asset/profile_picture.jpg';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="scroll-mt-14 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="About Me" />
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
          <img
            src={profileImage}
            alt="Hoang Pham"
            className="size-48 shrink-0 rounded-full border-2 border-blue-400/30 object-cover"
          />
          <p className="text-lg leading-relaxed text-gray-300">
            I build LLM applications and the backend services around them: multi-agent workflows, MCP servers and
            document-processing pipelines, deployed on Azure and AWS. I currently work at NTT DATA VDS in Hanoi. Before
            LLM systems I worked in computer vision, on OCR, object detection and 3D reconstruction.
          </p>
        </div>
      </div>
    </section>
  );
}
