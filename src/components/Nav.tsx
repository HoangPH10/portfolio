import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { Moon, Sun, SunMoon } from 'lucide-react';
import { themes, useTheme } from '../theme';

// In page order: the active link is the last section scrolled past
const sections = ['About', 'Projects', 'Experience', 'Skills', 'Education', 'Certifications', 'Contact'].map(
  (label) => ({ label, id: label.toLowerCase() }),
);

function useScrollState() {
  const [state, setState] = useState({ scrolled: false, active: '' });
  useEffect(() => {
    const update = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = sections.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4,
      );
      const active = (atBottom ? sections : passed).at(-1)?.id ?? '';
      const scrolled = window.scrollY > 8;
      setState((prev) => (prev.active === active && prev.scrolled === scrolled ? prev : { scrolled, active }));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return state;
}

const themeIcons = { auto: SunMoon, light: Sun, dark: Moon };
const labelClass = 'text-[13px] font-bold tracking-[0.1em] uppercase';

/** Cycles auto, light, dark */
function ThemeToggle() {
  const { theme, cycle } = useTheme();
  const Icon = themeIcons[theme];
  const next = themes[(themes.indexOf(theme) + 1) % themes.length];
  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Theme: ${theme}. Switch to ${next}`}
      className={`flex h-9 min-w-[96px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line/60 bg-node px-3.5 text-subtle transition-colors hover:border-signal hover:text-link ${labelClass}`}
    >
      <Icon aria-hidden="true" className="size-4" /> {theme}
    </button>
  );
}

export function Nav() {
  const { scrolled, active } = useScrollState();
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-hairline bg-page/85 backdrop-blur-xl' : 'border-transparent'
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-grad-1 via-grad-2 to-grad-3"
        style={{ scaleX: scrollYProgress }}
      />
      <nav aria-label="Main" className="flex h-[71px] items-center justify-between px-[clamp(20px,5vw,64px)]">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="text-[20px] font-extrabold whitespace-nowrap text-heading"
        >
          Hoang Pham<span className="text-signal-2">.</span>
        </a>

        <ul className="hidden items-center gap-[clamp(20px,2.4vw,40px)] xl:flex">
          {sections.map(({ label, id }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === active ? 'location' : undefined}
                className={`relative block py-3 text-subtle transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-signal after:transition-transform hover:text-link aria-[current]:text-link aria-[current]:after:scale-x-100 ${labelClass}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="-mr-2.5 flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] text-heading xl:hidden"
          >
            <span className={`h-0.5 w-[22px] rounded-full bg-current transition ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`h-0.5 w-[22px] rounded-full bg-current transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-[22px] rounded-full bg-current transition ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="flex h-[calc(100svh-72px)] flex-col items-center gap-2 overflow-y-auto border-t border-hairline bg-page py-6 xl:hidden"
        >
          {sections.map(({ label, id }, index) => (
            <li key={id} className={index === 0 ? 'mt-auto' : index === sections.length - 1 ? 'mb-auto' : ''}>
              <a
                href={`#${id}`}
                aria-current={id === active ? 'location' : undefined}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 text-[20px] font-bold tracking-[0.12em] text-strong uppercase hover:text-link aria-[current]:text-link"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
