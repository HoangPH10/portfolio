import React from 'react';
import { SectionHeading } from './SectionHeading';
import { Timeline, TimelineHeader, TimelineItem } from './TimelineItem';
import hustLogo from '../assets/logos/hust.svg';
import husLogo from '../assets/logos/hus.png';

const education = [
  {
    degree: 'Master of Data Science',
    school: 'VNU University of Science',
    logo: husLogo,
    location: 'Hanoi, Vietnam',
    period: 'October 2025 - October 2027 (expected)',
  },
  {
    degree: 'Global ICT (Advanced Program)',
    school: 'Hanoi University of Science and Technology',
    logo: hustLogo,
    location: 'Hanoi, Vietnam',
    period: 'August 2018 - August 2023',
  },
];

export function Education() {
  return (
    <section id="education" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Education" />
        <Timeline>
          {education.map((edu, index) => (
            <TimelineItem key={`${edu.school}-${edu.period}`} side={index % 2 === 0 ? 'left' : 'right'}>
              <TimelineHeader logo={edu.logo} title={edu.degree} organization={edu.school} period={edu.period}>
                <p className="mt-1 text-body">{edu.location}</p>
              </TimelineHeader>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
