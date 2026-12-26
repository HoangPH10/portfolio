import React, { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { SectionHeading } from './SectionHeading';
import { pillClass } from './Graph';

const tones = {
  purple: { dot: 'bg-signal-2', border: 'border-signal-2/40' },
  blue: { dot: 'bg-signal', border: 'border-signal/40' },
  cyan: { dot: 'bg-cyan-500', border: 'border-cyan-500/40' },
  pink: { dot: 'bg-pink-500', border: 'border-pink-500/40' },
};

type Category = { name: string; tone: keyof typeof tones; skills: string[] };

const rows: Category[][] = [
  [
    {
      name: 'LLM & Agents',
      tone: 'purple',
      skills: ['LangGraph', 'LangChain', 'MCP', 'Azure OpenAI', 'Azure AI Search'],
    },
    { name: 'Machine Learning', tone: 'blue', skills: ['PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'] },
  ],
  [
    { name: 'Languages & Backend', tone: 'cyan', skills: ['Python', 'SQL', 'JavaScript', 'FastAPI', 'Flask'] },
    {
      name: 'Cloud & Tools',
      tone: 'pink',
      skills: ['Azure', 'AWS', 'Docker', 'Kubernetes', 'Git', 'Linux', 'Jira'],
    },
  ],
];

// Enough copies to fill a very wide screen while one of them scrolls out. globals.css moves the row by one copy.
const COPIES = [0, 1, 2, 3];

function SkillPill({ skill, tone }: { skill: string; tone: Category['tone'] }) {
  return (
    <li
      data-cursor
      className={`flex items-center gap-2.5 rounded-full border bg-panel px-5 py-2.5 font-semibold whitespace-nowrap text-strong ${tones[tone].border}`}
    >
      <span aria-hidden="true" className={`size-2 rounded-full ${tones[tone].dot}`} />
      {skill}
    </li>
  );
}

function MovingRow({ categories, reverse }: { categories: Category[]; reverse: boolean }) {
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track flex w-max ${reverse ? 'marquee-reverse' : ''}`}>
        {COPIES.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-4 pr-4">
            {categories.flatMap(({ skills, tone }) =>
              skills.map((skill) => <SkillPill key={skill} skill={skill} tone={tone} />),
            )}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  const reducedMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  const categories = rows.flat();

  return (
    <section id="skills" className="py-16">
      <SectionHeading title="Tech Stack" />
      {showAll || reducedMotion ? (
        <dl className="mx-auto max-w-4xl space-y-6 px-6">
          {categories.map(({ name, tone, skills }) => (
            <div key={name} className="md:flex md:items-baseline md:gap-6">
              <dt className="mb-3 font-semibold text-heading md:mb-0 md:w-44 md:shrink-0">{name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <SkillPill key={skill} skill={skill} tone={tone} />
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <>
          <div className="space-y-6">
            {rows.map((row, index) => (
              <MovingRow key={index} categories={row} reverse={index % 2 === 1} />
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 px-6 text-sm text-subtle">
            {categories.map(({ name, tone }) => (
              <li key={name} className="flex items-center gap-2">
                <span aria-hidden="true" className={`size-2 rounded-full ${tones[tone].dot}`} />
                {name}
              </li>
            ))}
          </ul>
        </>
      )}
      {!reducedMotion && (
        <div className="mt-6 text-center">
          <button type="button" onClick={() => setShowAll(!showAll)} className={pillClass}>
            {showAll ? 'Show moving rows' : 'Show all skills'}
          </button>
        </div>
      )}
    </section>
  );
}
