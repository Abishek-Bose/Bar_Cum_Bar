"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  stagger?: number;
  duration?: number;
  start?: string;
};

export default function SplitReveal({
  children,
  className = "",
  as: Tag = "div",
  stagger = 0.02,
  duration = 0.9,
  start = "top 88%",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let split: SplitText | null = null;
    let tween: gsap.core.Tween | null = null;

    const run = () => {
      split = new SplitText(el, { type: "chars,words" });
      gsap.set(el, { perspective: 600 });
      tween = gsap.from(split.chars, {
        yPercent: 100,
        opacity: 0,
        rotateX: -40,
        transformOrigin: "0% 50% -40",
        ease: "power3.out",
        duration,
        stagger,
        scrollTrigger: { trigger: el, start, once: true },
      });
    };

    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) fonts.ready.then(run);
    else run();

    return () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      split?.revert();
    };
  }, [duration, stagger, start]);

  const Element = Tag as React.ElementType;
  return (
    <Element ref={ref} className={className}>
      {children}
    </Element>
  );
}
