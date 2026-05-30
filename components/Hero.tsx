"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitReveal from "./SplitReveal";
import Reveal from "./Reveal";
import { IMG } from "@/lib/images";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: -12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-char-900"
    >
      {/* Ember glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 60% at 78% 45%, rgba(217,148,63,0.30) 0%, rgba(217,148,63,0.06) 35%, transparent 65%)",
        }}
      />

      {/* Cocktail image — right */}
      <div
        ref={imgRef}
        className="pointer-events-none absolute top-0 right-0 h-full w-full will-change-transform md:w-[52%]"
      >
        <img
          src={IMG.heroCocktail}
          alt="A smoking craft cocktail with a gold garnish"
          className="h-full w-full object-cover opacity-90"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 30%, #000 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 30%, #000 100%)",
          }}
        />
      </div>
      {/* Drifting smoke / glow */}
      <div
        className="smoke pointer-events-none absolute top-1/4 right-[10%] h-[60vh] w-[40vw] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(230,168,92,0.22), transparent 70%)" }}
      />

      {/* Copy — left */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-12">
        <div className="max-w-2xl">
          <Reveal as="p" className="font-label text-xs tracking-[0.35em] text-ember-500 uppercase">
            Craft cocktails &amp; fine dining · since 2019
          </Reveal>
          <SplitReveal
            as="h1"
            className="font-display mt-6 text-[14vw] leading-[0.92] font-medium tracking-tight md:text-[6.5vw]"
          >
            Where ingredients become gold
          </SplitReveal>
          <Reveal delay={300} className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#reserve"
              className="rounded-sm bg-cream px-7 py-3.5 text-xs font-label font-semibold tracking-[0.12em] text-char-900 uppercase transition-transform hover:scale-[1.03]"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="text-xs font-label tracking-[0.18em] text-cream-muted uppercase underline-offset-8 hover:text-cream hover:underline"
            >
              Explore the menu
            </a>
          </Reveal>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-label tracking-[0.3em] text-cream-muted uppercase">
        <span>Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-ember-500 to-transparent" />
      </div>
    </section>
  );
}
