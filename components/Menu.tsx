import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import { IMG } from "@/lib/images";

const DISHES = [
  {
    name: "Smoked Beetroot Tartare",
    desc: "Charred beet, horseradish snow, rye crisp",
    price: "24",
  },
  {
    name: "Gold-Leaf Scallop",
    desc: "Seared scallop, saffron beurre blanc, caviar",
    price: "38",
  },
  {
    name: "Ember Wagyu",
    desc: "Binchotan-grilled wagyu, bone marrow, miso",
    price: "64",
  },
  {
    name: "The Alchemist's Garden",
    desc: "Seasonal vegetables, black truffle, ash",
    price: "28",
  },
  {
    name: "Molten Valrhona",
    desc: "Dark chocolate, smoked salt, edible gold",
    price: "18",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="relative bg-char-950 px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-14 md:grid-cols-2 md:items-center md:gap-20">
        {/* Feature image */}
        <Reveal className="order-2 md:order-1">
          <div className="aspect-[4/5] w-full overflow-hidden">
            <img
              src={IMG.dish}
              alt="A signature plated dish"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Menu list */}
        <div className="order-1 md:order-2">
          <Reveal as="p" className="font-label text-xs tracking-[0.35em] text-ember-500 uppercase">
            The Kitchen
          </Reveal>
          <SplitReveal
            as="h2"
            className="font-display mt-6 text-5xl leading-[0.95] font-medium md:text-7xl"
          >
            Signature Plates
          </SplitReveal>

          <ul className="mt-12 flex flex-col">
            {DISHES.map((d, i) => (
              <Reveal key={d.name} delay={i * 60} className="border-t border-cream/12 py-5">
                <div className="flex items-baseline gap-3">
                  <h3 className="text-xl font-medium md:text-2xl">{d.name}</h3>
                  <span className="mb-1 flex-1 border-b border-dotted border-cream/25" />
                  <span className="font-display text-xl text-ember-500">${d.price}</span>
                </div>
                <p className="mt-1 text-sm text-cream-muted italic">{d.desc}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
