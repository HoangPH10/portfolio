import React from 'react';
import { Download, Github, Linkedin, MapPin } from 'lucide-react';
import { AgentGraph } from './AgentGraph';
import { Button } from './ui/button';
import { profile } from '../profile';

const outline = 'border-line bg-node text-heading hover:border-signal hover:bg-node-hover hover:text-heading';
const primary = 'bg-blue-600 text-white hover:bg-blue-700';

export function Hero() {
  return (
    <section id="top" className="flex min-h-[85svh] items-center px-6 pt-24 pb-12">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h1 className="mb-6 bg-gradient-to-r from-grad-1 via-grad-2 to-grad-3 bg-clip-text pb-2 text-5xl leading-tight font-bold text-transparent md:text-7xl md:leading-tight lg:text-6xl lg:leading-tight">
            Pham Huy Hoang
          </h1>
          <p className="mb-4 text-2xl font-semibold text-heading md:text-3xl">
            AI Engineer building multi-agent systems for enterprise teams
          </p>
          {/* <p className="mb-4 text-lg text-link">Python · LangGraph · MCP · Azure · AWS</p> */}
          <p className="mb-10 flex items-center justify-center gap-2 text-subtle lg:justify-start">
            <MapPin aria-hidden="true" className="size-4" />
            Hanoi, Vietnam (UTC+7)
          </p>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            {profile.cv && (
              <Button asChild size="lg" className={primary}>
                <a href={profile.cv} download data-magnetic>
                  <Download /> Download CV
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline" className={outline}>
              <a href={profile.github} data-magnetic target="_blank" rel="noopener noreferrer">
                <Github /> GitHub
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className={outline}>
              <a href={profile.linkedin} data-magnetic target="_blank" rel="noopener noreferrer">
                <Linkedin /> LinkedIn
              </a>
            </Button>
          </div>
        </div>
        <AgentGraph />
      </div>
    </section>
  );
}
