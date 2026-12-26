import React from 'react';
import { SectionHeading } from './SectionHeading';
import { Timeline, TimelineHeader, TimelineItem } from './TimelineItem';
import arsLogo from '../assets/logos/ars.png';
import fptLogo from '../assets/logos/fpt-software.svg';
import nttLogo from '../assets/logos/ntt-data.svg';
import panasonicLogo from '../assets/logos/panasonic.svg';

type Job = {
  title: string;
  company: string;
  logo: string;
  period: string;
  points: Array<{ project?: string; text: string }>;
  skills: string[];
};

const experiences: Job[] = [
  {
    title: 'AI Engineer',
    company: 'NTT DATA VDS',
    logo: nttLogo,
    period: 'July 2025 - Present',
    points: [
      {
        project: 'Systems engineering copilot',
        text: 'Developed a method to convert LangChain tool calls into MCP tool calls, then integrated the MCP server with Deep Agents. Moved the tests to pytest and GitLab CI, reaching over 80% coverage and cutting test time by 20%.',
      },
      {
        project: 'Brose Multi-Agent Services',
        text: 'Worked on agents that extract requirements and tailgate parameters from PDF specifications. Presented at Microsoft AI Tour Frankfurt 2025.',
      },
      {
        project: 'Interview application',
        text: 'Built LangGraph agents that score how well a CV fits a job and run a practice interview. Deployed them to AWS ECS with Terraform and to an internal Kubernetes cluster for company-wide use.',
      },
      {
        project: 'Data pipeline monitoring',
        text: 'Built a service that picks up failed Azure Data Factory runs, uses an LLM with an error knowledge base to find the cause and suggest a fix, then opens a Jira ticket and sends an Outlook alert. Moved pipelines to parallel execution, cutting 3-10 minutes from each run.',
      },
    ],
    skills: ['LangGraph', 'MCP', 'FastAPI', 'Azure', 'AWS', 'Kubernetes'],
  },
  {
    title: 'AI Engineer',
    company: 'Panasonic R&D Center Vietnam',
    logo: panasonicLogo,
    period: 'August 2024 - June 2025',
    points: [
      {
        project: 'Planogram service',
        text: 'Built a pipeline that captures shelf images, reads price tags with Azure OCR and stores the results in Azure Blob Storage. Designed its Flask APIs and PostgreSQL database.',
      },
      {
        project: '3D BIM system',
        text: 'Adapted PointNet to a custom dataset for 3D object segmentation and classification, reaching over 92% accuracy. Packaged the workflows with Docker.',
      },
    ],
    skills: ['Computer Vision', '3D Deep Learning', 'Azure', 'Flask', 'PostgreSQL', 'Docker'],
  },
  {
    title: 'AI Engineer',
    company: 'ARS Vietnam',
    logo: arsLogo,
    period: 'April 2023 - July 2024',
    points: [
      {
        project: 'Business form reader',
        text: 'Designed and deployed a pipeline that extracts invoice numbers, product codes, quantities and unit costs from Japanese invoices. Fine-tuned the CRAFT text detection model to over 85% F1 and converted it to ONNX and TensorRT, helping cut total processing time by 1.5 seconds.',
      },
      {
        project: 'Cow management',
        text: 'Retrained YOLOv8s to detect cow heads and count the cows eating in each area, reaching 88.6% mAP. Built a Flask demo that streams live camera video to the AI server and shows the results.',
      },
    ],
    skills: ['OCR', 'Object Detection', 'ONNX', 'TensorRT', 'Flask'],
  },
  {
    title: 'Frontend Developer',
    company: 'FPT Software',
    logo: fptLogo,
    period: 'July 2021 - April 2022',
    points: [
      { text: 'Implemented web features with React and Node.js.' },
      { text: 'Met with clients daily to agree on tasks, process and progress.' },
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
              <ul className="mt-5 mb-5 list-disc space-y-3 pl-5 text-body marker:text-signal">
                {exp.points.map(({ project, text }) => (
                  <li key={text}>
                    {project && <span className="block font-semibold text-heading">{project}</span>}
                    {text}
                  </li>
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
