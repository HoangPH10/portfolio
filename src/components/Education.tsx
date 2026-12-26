import React from 'react';
import { SectionHeading } from './SectionHeading';
import { Timeline, TimelineItem } from './TimelineItem';

const education = [
  {
    degree: 'Master of Data Science',
    school: 'VNU University of Science',
    location: 'Hanoi, Vietnam',
    period: 'October 2025 - October 2027 (expected)',
  },
  {
    degree: 'Global ICT (Advanced Program)',
    school: 'Hanoi University of Science and Technology',
    location: 'Hanoi, Vietnam',
    period: 'August 2018 - August 2023',
  },
];

export function Education() {
  return (
    <section id="education" className="scroll-mt-14 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="Education" />
        <Timeline>
          {education.map((edu, index) => (
            <TimelineItem key={`${edu.school}-${edu.period}`} side={index % 2 === 0 ? 'left' : 'right'}>
              <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
              <p className="text-blue-400">{edu.school}</p>
              <p className="mt-1 text-sm text-purple-300">{edu.period}</p>
              <p className="mt-2 text-gray-300">{edu.location}</p>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
