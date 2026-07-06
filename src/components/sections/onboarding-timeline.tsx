"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneCall, Search, FileCheck2, Settings2, TrendingUp } from "lucide-react";
import { ONBOARDING_STEPS } from "@/lib/content";
import { cn } from "@/lib/utils";

const ICONS = [PhoneCall, Search, FileCheck2, Settings2, TrendingUp];

export default function OnboardingTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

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
      const next = Math.min(1, Math.max(0, traveled / total));
      line.style.transform = `scaleY(${next})`;
      setProgress(next);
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

  const stepCount = ONBOARDING_STEPS.length;

  return (
    <div ref={containerRef} className="relative mx-auto max-w-3xl">
      <div
        className="absolute left-7 top-7 bottom-7 w-px bg-border-strong sm:left-9"
        aria-hidden="true"
      />
      <div
        ref={lineRef}
        className="absolute left-7 top-7 bottom-7 w-px origin-top bg-primary sm:left-9"
        style={{ transform: "scaleY(0)" }}
        aria-hidden="true"
      />

      <ol className="space-y-14">
        {ONBOARDING_STEPS.map((step, index) => {
          const Icon = ICONS[index];
          const nodeThreshold = index / Math.max(1, stepCount - 1);
          const isActive = progress >= nodeThreshold - 0.02;

          return (
            <li key={step.title} className="relative pl-20 sm:pl-24">
              <span
                className={cn(
                  "absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border-2 transition-colors duration-300 sm:h-[4.5rem] sm:w-[4.5rem]",
                  isActive
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border-strong bg-card text-muted-foreground"
                )}
              >
                <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
              </span>

              <span className="inline-flex items-center rounded-full border border-border-strong bg-card px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                {step.dayRange}
              </span>
              <h3 className="mt-2 text-lg font-bold text-foreground sm:text-xl">{step.title}</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
