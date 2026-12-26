import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, BookOpen, ExternalLink, Github, Linkedin, Video, X } from 'lucide-react';
import { Button } from './ui/button';
import { SectionHeading } from './SectionHeading';

type Demo = { title: string; url: string };

const toEmbedUrl = (url: string) => {
  const match = url.match(/\/file\/d\/([^/]+)/);
  return match ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
};

type Box = {
  name: string;
  does?: string;
  kind: 'main' | 'agent' | 'system';
  /** Label on the arrow leading into this box */
  via?: string;
};

type Project = {
  title: string;
  featured?: boolean;
  details: Array<{ label: string; text: string }>;
  /** Boxes run top to bottom, then split into one column per branch */
  diagram: { steps: Box[]; branches?: Box[][]; caption: string };
  tech: string[];
  demo?: string;
  links: Array<{ label: string; href: string; icon: React.ElementType }>;
};

const projects: Project[] = [
  {
    title: 'Brose Multi-Agent Services',
    featured: true,
    details: [
      {
        label: 'Problem',
        text: 'Requirements for power tailgates arrive as PDF specifications. They have to be extracted, classified and imported into Codebeamer ALM, and parameters such as weight, angle and height have to be pulled out for knowledge-based engineering (KBE) tools.',
      },
      { label: 'My role', text: 'AI Engineer on the NTT DATA VDS project team.' },
      {
        label: 'Key decision',
        text: 'Each agent is deployed as an independent MCP server. The Deep Agent Framework reaches both through the same protocol, and either one can be updated without redeploying the other.',
      },
      { label: 'Result', text: 'Presented at Microsoft AI Tour Frankfurt on November 6, 2025.' },
    ],
    diagram: {
      steps: [{ name: 'Deep Agent Framework', kind: 'main' }],
      branches: [
        [
          {
            name: 'Requirements Agent',
            does: 'Extracts requirements from PDF specifications and classifies them',
            kind: 'agent',
            via: 'MCP',
          },
          { name: 'Codebeamer ALM', kind: 'system' },
        ],
        [
          {
            name: 'KBE Agent',
            does: 'Extracts tailgate parameters and interprets simulation results',
            kind: 'agent',
            via: 'MCP',
          },
          { name: 'KBE tools', kind: 'system' },
        ],
      ],
      caption: 'Two agents, each running as its own MCP server',
    },
    tech: ['LangGraph', 'LangChain', 'MCP', 'Agent Skills', 'OpenAI', 'Azure'],
    links: [
      {
        label: 'LinkedIn post',
        href: 'https://www.linkedin.com/posts/jens-krueger-780a131_nttdata-brose-microsoft-activity-7392509382149701632-Ajqd/',
        icon: Linkedin,
      },
      {
        label: 'Related article (German)',
        href: 'https://de.nttdata.com/insights/blog/agentic-product-development',
        icon: BookOpen,
      },
    ],
  },
  {
    title: 'Interview Simulator',
    details: [
      {
        label: 'Problem',
        text: 'Before an interview, a candidate needs to know how well their CV fits the job, and needs practice with feedback. The app scores the fit, generates interview questions from the CV and evaluates each answer.',
      },
      {
        label: 'My role',
        text: 'Solo developer. Designed and built the two agents, the FastAPI backend, the React frontend and the Terraform deployment.',
      },
      {
        label: 'Key decision',
        text: 'The interview graph pauses after each question and saves its state to SQLite. The answer arrives as a new request that resumes the graph from that point, so no connection stays open while the candidate thinks.',
      },
      { label: 'Result', text: 'Four services deployed to AWS ECS with Terraform.' },
    ],
    diagram: {
      steps: [
        { name: 'React frontend', kind: 'system' },
        { name: 'FastAPI backend', does: 'Runs the CV match, then starts the interview', kind: 'main', via: 'HTTP, streamed over SSE' },
      ],
      branches: [
        [
          {
            name: 'CV Match Agent',
            does: 'Reads the CV and job description in parallel, then scores the fit',
            kind: 'agent',
            via: 'A2A',
          },
          { name: 'Azure OpenAI', kind: 'system' },
        ],
        [
          {
            name: 'Interview Agent',
            does: 'Generates interview questions from the CV and evaluates each answer',
            kind: 'agent',
            via: 'A2A',
          },
          { name: 'Azure OpenAI', kind: 'system' },
        ],
      ],
      caption: 'Both agents are LangGraph workflows that save their state to SQLite',
    },
    tech: ['LangGraph', 'A2A Protocol', 'FastAPI', 'React', 'Azure OpenAI', 'AWS ECS', 'Terraform'],
    demo: 'https://drive.google.com/file/d/1d7BwO46k3wU445JWH0EXkb7W7LBhLjg2/view?usp=sharing',
    links: [],
  },
  {
    title: 'AI Chatbot with MCP',
    details: [
      {
        label: 'Problem',
        text: 'A language model cannot answer questions about private documents it has never seen. It has to look them up, and keyword search alone misses questions worded differently from the text.',
      },
      { label: 'My role', text: 'Personal project. Designed and built end to end.' },
      {
        label: 'Key decision',
        text: 'Search runs in its own MCP server instead of inside the agent. Any MCP client can use the tool, and the search backend can change without touching the chatbot.',
      },
      { label: 'Result', text: 'A working chatbot that shows each tool call and result as it answers. The code is public.' },
    ],
    diagram: {
      steps: [
        { name: 'Streamlit chat', kind: 'system' },
        { name: 'LangChain agent', does: 'Runs on Gemini and decides when to search', kind: 'main' },
        { name: 'MCP server', does: 'Exposes one tool, search_tool', kind: 'agent', via: 'MCP' },
      ],
      branches: [
        [{ name: 'Azure OpenAI', does: 'Embeds the question', kind: 'system' }],
        [{ name: 'Azure AI Search', does: 'Runs a keyword and vector query', kind: 'system' }],
      ],
      caption: 'The agent and the search tool run as separate services',
    },
    tech: ['MCP', 'LangChain', 'RAG', 'Azure AI Search', 'Azure OpenAI', 'Gemini', 'Streamlit'],
    demo: 'https://drive.google.com/file/d/1NuNBUe9TLHiv0r2vAkU0NWsw14qBnTeV/view?usp=sharing',
    links: [{ label: 'Code', href: 'https://github.com/HoangPH10/ai-chatbot-project', icon: Github }],
  },
  {
    title: 'CV to Portfolio Generator',
    details: [
      {
        label: 'Problem',
        text: 'Turning a CV into a portfolio website by hand means copying the same content into HTML and styling it. This tool goes from a PDF to a finished site in one run.',
      },
      { label: 'My role', text: 'Personal project. Designed and built end to end.' },
      {
        label: 'Key decision',
        text: 'Reading the CV and writing the site are separate model calls, with structured JSON in between. The extracted data can be checked on its own, and the command line version reuses saved steps on the next run.',
      },
      { label: 'Result', text: 'Works from the command line or a Streamlit app. The code is public.' },
    ],
    diagram: {
      steps: [
        { name: 'CV in PDF', kind: 'system' },
        { name: 'Azure Document Intelligence', does: 'Converts the PDF to Markdown', kind: 'agent' },
        { name: 'Azure OpenAI', does: 'Extracts the CV data', kind: 'agent', via: 'Markdown' },
        { name: 'Azure OpenAI', does: 'Writes the website code', kind: 'agent', via: 'JSON' },
        { name: 'Portfolio website', kind: 'system', via: 'HTML, CSS, JavaScript' },
      ],
      caption: 'LangChain runs both Azure OpenAI steps',
    },
    tech: ['LangChain', 'Azure OpenAI', 'Azure Document Intelligence', 'Streamlit'],
    demo: 'https://drive.google.com/file/d/1oFWhfoUGskSf19dxkTFCbtE9AoEW5NCf/view?usp=sharing',
    links: [{ label: 'Code', href: 'https://github.com/HoangPH10/portfolio-generation-project', icon: Github }],
  },
];

const actionClass =
  'border-gray-600 bg-gray-800/60 text-gray-200 hover:border-blue-400 hover:bg-gray-800 hover:text-white';

function ActionLink({ href, icon: Icon, label }: { href: string; icon: React.ElementType; label: string }) {
  return (
    <Button asChild size="sm" variant="outline" className={actionClass}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Icon /> {label}
      </a>
    </Button>
  );
}

function TechTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-sm text-blue-300">
          {item}
        </li>
      ))}
    </ul>
  );
}

const boxStyles = {
  main: 'border-purple-400/50 bg-purple-500/15',
  agent: 'border-blue-400/50 bg-blue-500/15',
  system: 'border-gray-600 bg-gray-800/60',
};

function DiagramBox({ box, arrow, grow }: { box: Box; arrow: boolean; grow?: boolean }) {
  return (
    <>
      {arrow && (
        <div className="flex items-center justify-center gap-1.5 py-2 text-sm text-gray-400">
          <ArrowDown aria-hidden="true" className="size-4" /> {box.via}
        </div>
      )}
      <div
        className={`flex flex-col justify-center rounded-lg border px-2 py-3 text-center sm:px-4 ${boxStyles[box.kind]} ${
          grow ? 'flex-1' : ''
        }`}
      >
        <p className="font-semibold text-white">{box.name}</p>
        {box.does && <p className="mt-1 text-xs text-gray-300 sm:text-sm">{box.does}</p>}
      </div>
    </>
  );
}

function ArchitectureDiagram({ steps, branches, caption }: Project['diagram']) {
  return (
    <figure className="self-start rounded-lg border border-gray-700/50 bg-gray-950/60 p-4 sm:p-6">
      <div className="flex flex-col">
        {steps.map((box, index) => (
          <DiagramBox key={index} box={box} arrow={index > 0} />
        ))}
      </div>
      {branches && (
        <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6">
          {branches.map((branch, column) => (
            <div key={column} className="flex min-w-0 flex-col">
              {branch.map((box, index) => (
                <DiagramBox key={index} box={box} arrow grow={index === 0} />
              ))}
            </div>
          ))}
        </div>
      )}
      <figcaption className="mt-4 text-center text-sm text-gray-400">{caption}</figcaption>
    </figure>
  );
}

function ProjectCard({
  project,
  onDemo,
}: {
  project: Project;
  onDemo: (demo: Demo, opener: HTMLButtonElement) => void;
}) {
  const { title, featured, details, diagram, tech, demo, links } = project;
  return (
    <article
      className={`rounded-xl border bg-gray-900/80 p-5 sm:p-8 ${featured ? 'border-blue-400/40' : 'border-gray-700/50'}`}
    >
      <h3 className="mb-6 text-2xl font-bold text-white md:text-3xl">{title}</h3>
      <div className="mb-6 grid gap-8 lg:grid-cols-2">
        <dl className="space-y-5">
          {details.map(({ label, text }) => (
            <div key={label}>
              <dt className="mb-1 font-semibold text-white">{label}</dt>
              <dd className="leading-relaxed text-gray-300">{text}</dd>
            </div>
          ))}
        </dl>
        <ArchitectureDiagram {...diagram} />
      </div>
      <TechTags items={tech} />
      <div className="mt-6 flex flex-wrap gap-2">
        {demo && (
          <Button
            size="sm"
            variant="outline"
            className={actionClass}
            onClick={(e: React.MouseEvent<HTMLButtonElement>) => onDemo({ title, url: demo }, e.currentTarget)}
          >
            <Video /> Demo
          </Button>
        )}
        {links.map((link) => (
          <ActionLink key={link.href} {...link} />
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  const [modalDemo, setModalDemo] = useState<Demo | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!modalDemo) return;
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setModalDemo(null);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      openerRef.current?.focus();
    };
  }, [modalDemo]);

  return (
    <>
    <section id="projects" className="scroll-mt-14 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Projects" />
        <div className="space-y-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onDemo={(demo, opener) => {
                openerRef.current = opener;
                setModalDemo(demo);
              }}
            />
          ))}
        </div>
      </div>
    </section>

    {/* Video Demo Modal */}
    <AnimatePresence mode="wait">
      {modalDemo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Demo video: ${modalDemo.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-6 sm:p-12"
          onClick={() => setModalDemo(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-4xl bg-[#0f0f0f] rounded-xl overflow-hidden shadow-2xl border border-gray-800"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            {/* YouTube-style header bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#212121] border-b border-gray-700/60">
              <div className="flex items-center gap-3 min-w-0">
                {/* Red play icon like YouTube */}
                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
                  <rect width="24" height="24" rx="5" fill="#FF0000" />
                  <polygon points="9.5,7 17,12 9.5,17" fill="white" />
                </svg>
                <span className="text-white font-semibold text-sm sm:text-base truncate">{modalDemo.title}</span>
              </div>
              <button
                className="ml-4 p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                onClick={() => setModalDemo(null)}
                aria-label="Close"
                autoFocus
              >
                <X size={20} />
              </button>
            </div>

            {/* Video — 16:9, full width */}
            <div className="w-full bg-black" style={{ aspectRatio: "16/9" }}>
              <iframe
                src={toEmbedUrl(modalDemo.url)}
                title={`Demo video: ${modalDemo.title}`}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>

            {/* YouTube-style bottom bar */}
            <div className="px-4 py-3 bg-[#212121] flex items-center justify-between gap-2">
              <p className="text-gray-400 text-xs sm:text-sm truncate">Demo video: {modalDemo.title}</p>
              <a
                href={modalDemo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors shrink-0"
              >
                <ExternalLink size={13} />
                <span className="hidden sm:inline">Open in Drive</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
