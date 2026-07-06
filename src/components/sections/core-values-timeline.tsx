"use client";

import { useEffect, useRef } from "react";
import { ShieldCheck, Sprout, HeartHandshake, Compass } from "lucide-react";
import { CORE_VALUES } from "@/lib/content";

const ICONS = [ShieldCheck, Sprout, HeartHandshake, Compass];

export default function CoreValuesTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    let raf = 0;

    const update = () => {
      const rect = container.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const start = viewportH * 0.85;
      const end = viewportH * 0.4;
      const total = rect.height + (start - end);
      const traveled = start - rect.top;
      const progress = Math.min(1, Math.max(0, traveled / total));
      line.style.transform = `scaleY(${progress})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-2xl">
      <div
        className="absolute left-6 top-6 bottom-6 w-px bg-border-strong sm:left-8"
        aria-hidden="true"
      />
      <div
        ref={lineRef}
        className="absolute left-6 top-6 bottom-6 w-px origin-top bg-primary sm:left-8"
        style={{ transform: "scaleY(0)" }}
        aria-hidden="true"
      />
      <ol className="space-y-12">
        {CORE_VALUES.map((value, index) => {
          const Icon = ICONS[index];
          return (
            <li key={value.title} className="relative pl-16 sm:pl-20">
              <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-card text-primary sm:h-16 sm:w-16">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {value.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
