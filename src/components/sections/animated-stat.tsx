"use client";

import { useEffect, useRef, useState } from "react";

const PARTS_RE = /^([^\d]*)([\d.]+)(.*)$/;

function easeOutQuad(t: number) {
  return 1 - (1 - t) * (1 - t);
}

export default function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Render the real final value by default (SSR/no-JS safe, no CLS), and
  // only swap to a count-up animation once the element scrolls into view.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = value.match(PARTS_RE);
    const el = ref.current;
    if (!match || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, numberStr, suffix] = match;
    const target = parseFloat(numberStr);
    const decimals = numberStr.includes(".") ? numberStr.split(".")[1].length : 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1400;
        const start = performance.now();

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(1, elapsed / duration);
          const current = target * easeOutQuad(progress);
          setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
