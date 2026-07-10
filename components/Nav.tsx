"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "~", cmd: "home" },
  { id: "about", label: "about", cmd: "about" },
  { id: "experience", label: "experience", cmd: "work" },
  { id: "skills", label: "skills", cmd: "skills" },
  { id: "projects", label: "projects", cmd: "projects" },
  { id: "blog", label: "blog", cmd: "blog" },
  { id: "contact", label: "contact", cmd: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-term-green/25 bg-term-bg/85 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#home"
          className="font-pixel text-xs text-term-green text-glow sm:text-sm"
        >
          nhan4013<span className="animate-blink text-term-greenBright">_</span>
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-5 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`text-xl transition-all hover:text-term-greenBright hover:text-glow ${
                  active === item.id
                    ? "text-term-green text-glow"
                    : "text-term-muted"
                }`}
              >
                <span className="text-term-greenFaint">./</span>
                {item.cmd}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="text-2xl text-term-green md:hidden"
        >
          {open ? "[ x ]" : "[ = ]"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="flex flex-col gap-1 border-t border-term-green/20 px-5 py-3 md:hidden">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`block py-1.5 text-xl ${
                  active === item.id ? "text-term-green" : "text-term-muted"
                }`}
              >
                <span className="text-term-greenFaint">./</span>
                {item.cmd}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
