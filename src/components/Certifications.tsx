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
    <section id="certifications" className="scroll-mt-14 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="Certifications" />
        <ul className="grid gap-4 md:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.title} className="flex gap-4 rounded-lg border border-gray-700/50 bg-gray-900/70 p-5">
              <Award aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-yellow-400" />
              <div>
                <h3 className="font-semibold text-white">{cert.title}</h3>
                <p className="text-gray-400">{cert.issuer}</p>
                <p className="mt-1 text-sm text-yellow-300">{cert.period}</p>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm text-blue-400 hover:underline"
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
