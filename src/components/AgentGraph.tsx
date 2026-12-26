import React, { useState } from 'react';
import { Edges, delay, pillClass } from './Graph';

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

/** A question goes to the agent, which calls one tool and answers. Plays once per question. */
export function AgentGraph() {
  const [selected, setSelected] = useState(0);
  const { answer, link } = routes[selected];

  return (
    <div className="w-full rounded-xl border border-signal/40 bg-panel p-4 text-left sm:p-6">
      <p className="mb-3 font-semibold text-heading">Ask my agent</p>
      <div className="flex flex-wrap gap-2">
        {routes.map((route, index) => (
          <button
            key={route.question}
            type="button"
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={pillClass}
          >
            {route.question}
          </button>
        ))}
      </div>

      {/* The key restarts the animation for each question */}
      <div key={selected} className="mt-6">
        <div className="mx-auto w-40 rounded-lg border border-signal-2/50 bg-purple-500/15 px-4 py-3 text-center">
          <p className="font-semibold text-heading">Agent</p>
          <p className="text-sm text-body">Picks a tool</p>
        </div>
        <Edges count={routes.length} active={[selected]} start={0.25} />
        <div className="grid grid-cols-3">
          {routes.map((route, index) => (
            <div key={route.tool} className="px-1 sm:px-2">
              <p
                className={`rounded-lg border py-3 text-center text-xs font-semibold sm:text-sm ${
                  index === selected
                    ? 'trace-node border-signal bg-blue-600 text-white'
                    : 'border-line bg-node text-subtle'
                }`}
                style={index === selected ? delay(0.6) : undefined}
              >
                {route.tool}
              </p>
            </div>
          ))}
        </div>
        <Edges count={routes.length} active={[selected]} start={0.85} flip />
      </div>

      <div aria-live="polite" className="min-h-36 rounded-lg border border-signal-2/50 bg-purple-500/15 p-4 sm:min-h-32">
        <div key={selected} className="trace-answer" style={delay(1.2)}>
          <p className="leading-relaxed text-strong">{answer}</p>
          <a
            href={link.href}
            className="mt-2 inline-block font-semibold text-link underline underline-offset-4 hover:text-heading"
          >
            {link.label}
          </a>
        </div>
      </div>
      <p className="mt-3 text-sm text-subtle">The answers are scripted. The systems below are real.</p>
    </div>
  );
}
