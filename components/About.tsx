import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import { IMG } from "@/lib/images";

const STATS = [
  { value: "2019", label: "Established" },
  { value: "40", label: "Signature cocktails" },
  { value: "2", label: "Tasting menus" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-char-900 px-6 py-28 md:px-12 md:py-40">
      {/* Faint interior backdrop */}
      <img
        src={IMG.interiorPendant}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-char-900 via-char-900/70 to-char-900" />

      <div className="relative z-10 mx-auto max-w-[1300px] text-center">
        <Reveal as="p" className="font-label text-xs tracking-[0.35em] text-ember-500 uppercase">
          Our Story
        </Reveal>
        <SplitReveal
          as="h2"
          className="font-display mx-auto mt-8 max-w-4xl text-2xl leading-[1.3] font-medium md:text-[2.4vw] md:leading-[1.3]"
        >
          We treat the kitchen and the bar as a laboratory — where fire, smoke
          and rare ingredients are transmuted into something golden. Every plate
          and every glass is an experiment in pleasure.
        </SplitReveal>

        <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-6 border-t border-cream/15 pt-10">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <p className="font-display text-4xl text-ember-500 md:text-6xl">{s.value}</p>
              <p className="mt-2 text-[11px] font-label tracking-[0.2em] text-cream-muted uppercase">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
