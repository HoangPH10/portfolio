import React from 'react';
import { SectionHeading } from './SectionHeading';
import { Timeline, TimelineHeader, TimelineItem } from './TimelineItem';
import arsLogo from '../assets/logos/ars.png';
import fptLogo from '../assets/logos/fpt-software.svg';
import nttLogo from '../assets/logos/ntt-data.svg';
import panasonicLogo from '../assets/logos/panasonic.svg';

const experiences = [
  {
    title: 'AI Engineer',
    company: 'NTT DATA VDS',
    logo: nttLogo,
    period: 'July 2025 - Present',
    points: [
      'Developed a way to convert LangChain tool calls into MCP tool calls, and integrated the MCP server with Deep Agents for a systems engineering copilot.',
      'Migrated unit tests to pytest and automated them in GitLab CI, reaching over 80% coverage and cutting test time by 20%.',
      'Built CV-matching and interview agents with LangGraph and FastAPI, deployed to AWS ECS with Terraform and to an internal Kubernetes cluster.',
      'Moved Azure Data Factory and Databricks pipelines from sequential to parallel execution, cutting 3-10 minutes from each run.',
    ],
    skills: ['Multi-Agent Systems', 'MCP', 'Azure', 'AWS', 'FastAPI'],
  },
  {
    title: 'AI Engineer',
    company: 'Panasonic R&D Center Vietnam',
    logo: panasonicLogo,
    period: 'August 2024 - June 2025',
    points: [
      'Built a retail pipeline that captures shelf images, reads price tags with Azure OCR and stores the results in Azure Blob Storage.',
      'Designed Flask APIs backed by PostgreSQL to serve the pipeline data.',
      'Adapted PointNet to a custom dataset for 3D object segmentation and classification, reaching over 92% accuracy.',
    ],
    skills: ['Computer Vision', '3D Deep Learning', 'Azure', 'Flask'],
  },
  {
    title: 'AI Engineer',
    company: 'ARS Vietnam',
    logo: arsLogo,
    period: 'April 2023 - July 2024',
    points: [
      'Built an OCR pipeline that extracts invoice numbers, product codes, quantities and unit costs from Japanese invoices.',
      'Fine-tuned the CRAFT text detection model to over 85% F1, then converted it to ONNX and TensorRT, helping cut total processing time by 1.5 seconds.',
      'Retrained YOLOv8s to count feeding cows from live camera streams, reaching 88.6% mAP.',
    ],
    skills: ['OCR', 'Object Detection', 'ONNX', 'TensorRT'],
  },
  {
    title: 'Frontend Developer',
    company: 'FPT Software',
    logo: fptLogo,
    period: 'July 2021 - April 2022',
    points: [
      'Implemented web features with React and Node.js.',
      'Met with clients daily to agree on tasks, process and progress.',
    ],
    skills: ['React', 'Node.js'],
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Experience" />
        <Timeline>
          {experiences.map((exp, index) => (
            <TimelineItem key={`${exp.company}-${exp.period}`} side={index % 2 === 0 ? 'left' : 'right'}>
              <TimelineHeader logo={exp.logo} title={exp.title} organization={exp.company} period={exp.period} />
              <ul className="mt-5 mb-4 list-disc space-y-2 pl-5 text-body marker:text-signal">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-signal-2/30 bg-purple-500/20 px-3 py-1 text-sm text-violet-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
