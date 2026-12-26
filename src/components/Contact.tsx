import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { profile } from '../profile';

const contacts = [
  { icon: Mail, label: 'Email', detail: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: 'LinkedIn', detail: 'Hoang Pham', href: profile.linkedin },
  { icon: Github, label: 'GitHub', detail: 'HoangPH10', href: profile.github },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-14 px-6 pt-16 pb-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title="Contact" subtitle="Email is the fastest way to reach me." />
        <div className="grid gap-4 md:grid-cols-3">
          {contacts.map(({ icon: Icon, label, detail, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              className="flex items-center gap-4 rounded-lg border border-gray-700/50 bg-gray-900/70 p-5 transition-colors hover:border-blue-400"
            >
              <Icon aria-hidden="true" className="size-6 shrink-0 text-blue-400" />
              <span className="min-w-0">
                <span className="block font-semibold text-white">{label}</span>
                <span className="block break-words text-gray-400">{detail}</span>
              </span>
            </a>
          ))}
        </div>
        <footer className="mt-16 border-t border-gray-700/50 pt-8 text-center text-gray-500">
          © 2026 Hoang Pham
        </footer>
      </div>
    </section>
  );
}
