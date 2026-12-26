import React from 'react';
import { MotionConfig } from 'motion/react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';
import { NeuralBackground } from './components/NeuralBackground';
import { CursorEffects } from './components/CursorEffects';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <NeuralBackground />
        <div className="relative z-10">
          <Nav />
          <main>
            <Hero />
            <About />
            <Projects />
            <Experience />
            <TechStack />
            <Education />
            <Certifications />
            <Contact />
          </main>
        </div>
        <CursorEffects />
      </div>
    </MotionConfig>
  );
}
