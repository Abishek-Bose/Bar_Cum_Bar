"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "The Bar", href: "#bar" },
  { label: "Experience", href: "#experience" },
  { label: "Reserve", href: "#reserve" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-char-950/70 backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <ul className="hidden items-center gap-8 text-xs font-label tracking-[0.15em] uppercase md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="opacity-80 transition-opacity hover:opacity-100 hover:text-ember-500">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#top"
          className="font-display text-lg tracking-[0.35em] md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          THE ALCHEMIST
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <a
            href="tel:+15550123456"
            className="text-xs font-label tracking-[0.15em] opacity-80 hover:opacity-100"
          >
            +1 555 012 3456
          </a>
          <a
            href="#reserve"
            className="rounded-sm bg-cream px-5 py-2.5 text-xs font-label font-semibold tracking-[0.12em] text-char-900 uppercase transition-transform hover:scale-[1.03]"
          >
            Reserve a Table
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`h-px w-6 bg-current transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-current transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-4 bg-char-950/95 px-6 pb-8 pt-2 text-sm font-label tracking-[0.12em] uppercase backdrop-blur-md md:hidden">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="inline-block rounded-sm bg-cream px-5 py-2.5 font-semibold text-char-900"
            >
              Reserve a Table
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
