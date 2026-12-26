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
    <section id="contact" className="px-6 pt-16 pb-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Contact" subtitle="Email is the fastest way to reach me." />
        <div className="grid gap-4 md:grid-cols-3">
          {contacts.map(({ icon: Icon, label, detail, href }) => (
            <a
              key={label}
              data-glow
              href={href}
              {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              className="flex items-center gap-4 rounded-lg border border-hairline bg-panel p-5 transition-colors hover:border-signal"
            >
              <Icon aria-hidden="true" className="size-6 shrink-0 text-signal" />
              <span className="min-w-0">
                <span className="block font-semibold text-heading">{label}</span>
                <span className="block break-words text-subtle">{detail}</span>
              </span>
            </a>
          ))}
        </div>
        <footer className="mt-16 border-t border-hairline pt-8 text-center text-subtle">
          © 2026 Hoang Pham
        </footer>
      </div>
    </section>
  );
}
