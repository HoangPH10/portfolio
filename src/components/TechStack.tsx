import React from 'react';
import { SectionHeading } from './SectionHeading';

const categories = [
  { name: 'LLM & Agents', skills: ['LangGraph', 'LangChain', 'MCP', 'Azure OpenAI', 'Azure AI Search'] },
  { name: 'Machine Learning', skills: ['PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'] },
  { name: 'Languages', skills: ['Python', 'SQL', 'JavaScript'] },
  { name: 'Backend', skills: ['FastAPI', 'Flask'] },
  { name: 'Cloud & DevOps', skills: ['Azure', 'AWS', 'Docker', 'Kubernetes'] },
  { name: 'Tools', skills: ['Git', 'Linux', 'Jira'] },
];

export function TechStack() {
  return (
    <section id="skills" className="scroll-mt-14 px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading title="Tech Stack" />
        <dl className="space-y-5">
          {categories.map((category) => (
            <div key={category.name} className="sm:flex sm:items-baseline sm:gap-6">
              <dt className="mb-2 font-semibold text-white sm:mb-0 sm:w-40 sm:shrink-0">{category.name}</dt>
              <dd className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-sm text-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
