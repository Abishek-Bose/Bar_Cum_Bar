"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SplitReveal from "./SplitReveal";
import { IMG } from "@/lib/images";

export default function Reservation() {
  const [sent, setSent] = useState(false);

  const field =
    "w-full border-b border-cream/25 bg-transparent py-3 text-sm text-cream placeholder:text-cream-muted/70 outline-none transition-colors focus:border-ember-500";

  return (
    <section id="reserve" className="relative bg-char-900">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 md:grid-cols-2">
        {/* Form */}
        <div className="flex items-center px-6 py-24 md:px-16 md:py-32">
          <div className="w-full max-w-md">
            <Reveal as="p" className="font-label text-xs tracking-[0.35em] text-ember-500 uppercase">
              Reservations
            </Reveal>
            <SplitReveal as="h2" className="font-display mt-6 text-5xl leading-[0.95] font-medium md:text-6xl">
              Reserve a Table
            </SplitReveal>

            {sent ? (
              <div className="mt-10 flex flex-col items-start gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ember-500 text-char-900">✓</span>
                <p className="font-display text-2xl">Reservation requested</p>
                <p className="text-sm text-cream-muted">
                  Our maître d&apos; will confirm your table by email shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-10 flex flex-col gap-6"
              >
                <input className={field} name="name" placeholder="Full name" required />
                <input className={field} name="email" type="email" placeholder="Email" required />
                <div className="grid grid-cols-2 gap-6">
                  <input className={field} name="date" type="date" required />
                  <input className={field} name="time" type="time" required />
                </div>
                <select className={`${field} appearance-none`} name="guests" defaultValue="">
                  <option value="" disabled className="bg-char-800">
                    Number of guests
                  </option>
                  {[2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n} className="bg-char-800">
                      {n} guests
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="mt-2 self-start rounded-sm bg-cream px-8 py-3.5 text-xs font-label font-semibold tracking-[0.12em] text-char-900 uppercase transition-transform hover:scale-[1.03]"
                >
                  Request a Table
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Image */}
        <div className="relative min-h-[50vh] md:min-h-full">
          <img
            src={IMG.interiorWarm}
            alt="The candlelit dining room"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-char-900/60 to-transparent" />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-cream/12 px-6 py-12 md:px-12">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl tracking-[0.25em]">THE ALCHEMIST</p>
            <p className="mt-3 max-w-xs text-sm text-cream-muted">
              Where ingredients become gold. Craft cocktails &amp; fine dining.
            </p>
          </div>
          <div className="text-sm text-cream-muted">
            <p className="text-[11px] font-label tracking-[0.2em] text-cream uppercase">Hours</p>
            <p className="mt-3">Tue–Sun · 18:00 – 01:00</p>
            <p>Closed Mondays</p>
          </div>
          <div className="text-sm text-cream-muted">
            <p className="text-[11px] font-label tracking-[0.2em] text-cream uppercase">Visit</p>
            <p className="mt-3">9 Mercer Street</p>
            <p>Downtown</p>
            <p className="mt-3">+1 555 012 3456</p>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1600px] flex-col gap-3 border-t border-cream/12 pt-6 text-[11px] font-label tracking-[0.2em] text-cream-muted uppercase md:flex-row md:items-center md:justify-between">
          <span>© 2026 The Alchemist. All rights reserved</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-ember-500">Instagram</a>
            <a href="#" className="hover:text-ember-500">Facebook</a>
            <a href="#" className="hover:text-ember-500">Privacy</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
