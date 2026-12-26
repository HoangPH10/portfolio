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
    <section id="education" className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="Education" />
        <Timeline>
          {education.map((edu, index) => (
            <TimelineItem key={`${edu.school}-${edu.period}`} side={index % 2 === 0 ? 'left' : 'right'}>
              <h3 className="text-xl font-bold text-heading">{edu.degree}</h3>
              <p className="text-signal">{edu.school}</p>
              <p className="mt-1 text-sm text-violet-ink">{edu.period}</p>
              <p className="mt-2 text-body">{edu.location}</p>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
