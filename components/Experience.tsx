"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import { IMG } from "@/lib/images";

const ITEMS = [
  {
    title: "Private Dining",
    body: "An intimate room for up to twelve, with a dedicated chef and a bespoke menu crafted around your evening.",
    img: IMG.interiorWarm,
    alt: "Candlelit private dining table",
  },
  {
    title: "Live Jazz",
    body: "Thursday through Sunday, a live trio fills the room with smoke-soft jazz until late.",
    img: IMG.interiorTables,
    alt: "Moody candlelit lounge",
  },
  {
    title: "The Chef's Table",
    body: "Six seats at the pass. Watch the brigade work fire and frost, course by course.",
    img: IMG.chef,
    alt: "Chef plating at the pass",
  },
  {
    title: "Sommelier Pairings",
    body: "Rare vintages and natural finds, matched to every plate by our head sommelier.",
    img: IMG.cocktailRed,
    alt: "A glass paired with the meal",
  },
];

export default function Experience() {
  const [open, setOpen] = useState(0);

  return (
    <section id="experience" className="relative bg-char-950 px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <Reveal as="p" className="font-label text-xs tracking-[0.35em] text-ember-500 uppercase">
          The Experience
        </Reveal>
        <SplitReveal as="h2" className="font-display mt-6 mb-16 text-5xl leading-[0.95] font-medium md:text-7xl">
          More than a meal
        </SplitReveal>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-start md:gap-20">
          <Reveal>
            <ul>
              {ITEMS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.title} className="border-b border-cream/12">
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between py-5 text-left"
                    >
                      <span className="font-display text-2xl md:text-3xl">{item.title}</span>
                      <span className={`text-2xl text-ember-500 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                        +
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-md pb-6 text-sm leading-relaxed text-cream-muted">{item.body}</p>
                        <div className="mb-6 aspect-[4/3] w-full overflow-hidden md:hidden">
                          <img src={item.img} alt={item.alt} className="h-full w-full object-cover" />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          {/* Swapping photo — desktop */}
          <Reveal delay={150} className="hidden md:block">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              {ITEMS.map((item, i) => (
                <img
                  key={item.title}
                  src={item.img}
                  alt={item.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${open === i ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
