import React, { useState } from 'react';

const routes = [
  {
    question: 'What do you build?',
    tool: 'Projects',
    answer:
      'Multi-agent systems that connect LLMs to real tools. One of them was presented at Microsoft AI Tour Frankfurt in 2025.',
    link: { label: 'See the projects', href: '#projects' },
  },
  {
    question: 'Where have you worked?',
    tool: 'Experience',
    answer: 'At NTT DATA VDS now. Before that at Panasonic R&D Center Vietnam, ARS Vietnam and FPT Software.',
    link: { label: 'See my experience', href: '#experience' },
  },
  {
    question: 'What are you certified in?',
    tool: 'Certifications',
    answer: 'Kubernetes application development, AWS solutions architecture and professional Scrum.',
    link: { label: 'See the certifications', href: '#certifications' },
  },
];

const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as React.CSSProperties;

/** Curves from the agent to each tool, or from the tools back to the answer with `flip`. */
function Edges({ active, flip }: { active: number; flip?: boolean }) {
  const path = (column: number) => {
    const x = ((column + 0.5) / routes.length) * 100;
    return flip ? `M${x} 0C${x} 60 50 40 50 100` : `M50 0C50 60 ${x} 40 ${x} 100`;
  };
  const svg = 'absolute inset-0 size-full fill-none';
  return (
    <div className="relative h-12" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`${svg} stroke-gray-600`}>
        {routes.map((route, column) => (
          <path key={route.tool} d={path(column)} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`${svg} trace-line ${flip ? 'stroke-purple-400' : 'stroke-blue-400'}`}
        strokeWidth="3"
        style={delay(flip ? 0.85 : 0.25)}
      >
        <path d={path(active)} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

/** A question goes to the agent, which calls one tool and answers. Plays once per question. */
export function AgentGraph() {
  const [selected, setSelected] = useState(0);
  const { answer, link } = routes[selected];

  return (
    <div className="w-full rounded-xl border border-blue-400/40 bg-gray-900/80 p-4 text-left sm:p-6">
      <p className="mb-3 font-semibold text-white">Ask my agent</p>
      <div className="flex flex-wrap gap-2">
        {routes.map((route, index) => (
          <button
            key={route.question}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className="cursor-pointer rounded-full border border-gray-600 bg-gray-800/60 px-3 py-1.5 text-left text-sm text-gray-300 transition-colors hover:border-blue-400 hover:text-white aria-pressed:border-blue-400 aria-pressed:bg-blue-500/20 aria-pressed:text-blue-300"
          >
            {route.question}
          </button>
        ))}
      </div>

      {/* The key restarts the animation for each question */}
      <div key={selected} className="mt-6">
        <div className="mx-auto w-40 rounded-lg border border-purple-400/50 bg-purple-500/15 px-4 py-3 text-center">
          <p className="font-semibold text-white">Agent</p>
          <p className="text-sm text-gray-300">Picks a tool</p>
        </div>
        <Edges active={selected} />
        <div className="grid grid-cols-3">
          {routes.map((route, index) => (
            <div key={route.tool} className="px-1 sm:px-2">
              <p
                className={`rounded-lg border py-3 text-center text-xs font-semibold sm:text-sm ${
                  index === selected
                    ? 'trace-node border-blue-400 bg-blue-600 text-white'
                    : 'border-gray-600 bg-gray-800/60 text-gray-400'
                }`}
                style={index === selected ? delay(0.6) : undefined}
              >
                {route.tool}
              </p>
            </div>
          ))}
        </div>
        <Edges active={selected} flip />
      </div>

      <div aria-live="polite" className="min-h-36 rounded-lg border border-purple-400/50 bg-purple-500/15 p-4 sm:min-h-32">
        <div key={selected} className="trace-answer" style={delay(1.2)}>
          <p className="leading-relaxed text-gray-200">{answer}</p>
          <a
            href={link.href}
            className="mt-2 inline-block font-semibold text-blue-300 underline underline-offset-4 hover:text-white"
          >
            {link.label}
          </a>
        </div>
      </div>
      <p className="mt-3 text-sm text-gray-400">The answers are scripted. The systems below are real.</p>
    </div>
  );
}
