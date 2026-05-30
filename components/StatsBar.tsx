"use client";

import { useEffect, useState } from "react";

export default function StatsBar() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-char-900 px-6 py-8 md:px-12">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 items-center gap-6 border-y border-cream/12 py-8 md:grid-cols-3">
        <div>
          <p className="text-[11px] font-label tracking-[0.2em] text-cream-muted uppercase">Hours</p>
          <p className="mt-1 text-sm font-semibold">Open until 01:00</p>
        </div>
        <div>
          <p className="text-[11px] font-label tracking-[0.2em] text-cream-muted uppercase">Find us</p>
          <p className="mt-1 text-sm font-semibold">Downtown · 9 Mercer St</p>
        </div>
        <div className="col-span-2 flex items-baseline justify-between md:col-span-1 md:justify-end md:gap-6">
          <p className="text-[11px] font-label tracking-[0.2em] text-cream-muted uppercase">Local time</p>
          <p className="font-display text-4xl tabular-nums text-ember-500 md:text-5xl">{time}</p>
        </div>
      </div>
    </section>
  );
}
