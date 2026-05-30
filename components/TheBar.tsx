"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import { IMG } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

const COCKTAILS = [
  {
    name: "The Philosopher's Stone",
    desc: "Aged rum, burnt cinnamon, bitters, gold dust",
  },
  {
    name: "Smoke & Mirrors",
    desc: "Mezcal, charred pineapple, applewood smoke",
  },
  {
    name: "The Golden Hour",
    desc: "Saffron gin, wildflower honey, citrus, prosecco",
  },
];

export default function TheBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.25, yPercent: 8 },
        {
          scale: 1,
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="bar"
      ref={sectionRef}
      className="relative grid min-h-screen grid-cols-1 overflow-hidden bg-char-900 md:grid-cols-2"
    >
      {/* Cocktail image */}
      <div className="relative h-[60vh] overflow-hidden md:h-auto">
        <div ref={imgRef} className="absolute inset-0 will-change-transform">
          <img
            src={IMG.barCocktail}
            alt="A candlelit signature cocktail at the bar"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-char-900/40" />
      </div>

      {/* Copy */}
      <div className="flex items-center px-6 py-20 md:px-16">
        <div className="max-w-xl">
          <Reveal as="p" className="font-label text-xs tracking-[0.35em] text-ember-500 uppercase">
            The Bar
          </Reveal>
          <SplitReveal
            as="h2"
            className="font-display mt-6 text-5xl leading-[0.95] font-medium md:text-7xl"
          >
            The Alchemy of the Bar
          </SplitReveal>
          <Reveal delay={150} className="mt-6 max-w-md text-cream-muted">
            Our bartenders are modern alchemists — distilling, smoking and
            infusing to turn the familiar into the extraordinary.
          </Reveal>

          <ul className="mt-12 flex flex-col">
            {COCKTAILS.map((c, i) => (
              <Reveal key={c.name} delay={i * 70} className="border-t border-cream/12 py-5">
                <h3 className="font-display text-2xl md:text-3xl">{c.name}</h3>
                <p className="mt-1 text-sm text-cream-muted italic">{c.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
