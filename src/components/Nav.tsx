import React from 'react';

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gray-700/50 bg-gray-950/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="font-bold text-white">
          <span className="sm:hidden" aria-hidden="true">HP</span>
          <span className="sr-only sm:not-sr-only">Hoang Pham</span>
        </a>
        <ul className="flex sm:gap-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block px-2 py-3 text-sm text-gray-300 transition-colors hover:text-blue-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
