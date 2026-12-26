import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const certifications: Array<{ title: string; issuer: string; period: string; verifyUrl?: string }> = [
  {
    title: 'Certified Kubernetes Application Developer',
    issuer: 'Cloud Native Computing Foundation',
    period: 'May 2025 - May 2027',
  },
  {
    title: 'AWS Certified Solutions Architect - Associate',
    issuer: 'Amazon Web Services',
    period: 'Feb 2025 - Feb 2028',
  },
  {
    title: 'Professional Scrum Master II',
    issuer: 'Scrum.org',
    period: 'Feb 2025',
  },
  {
    title: 'Microsoft Certified: Azure AI Engineer Associate',
    issuer: 'Microsoft',
    period: 'Earned Dec 2025 · Expired Dec 2026',
    verifyUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/hoangpham-4705/334AEE50D0EFA0BF',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Certifications" />
        <ul className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.title} data-glow className="flex gap-4 rounded-lg border border-hairline bg-panel p-5">
              <Award aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-gold" />
              <div>
                <h3 className="font-semibold text-heading">{cert.title}</h3>
                <p className="text-subtle">{cert.issuer}</p>
                <p className="mt-1 text-sm text-gold">{cert.period}</p>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm text-signal hover:underline"
                  >
                    Verify <ExternalLink aria-hidden="true" className="size-3.5" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
