"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import { ICON_MAP } from "@/components/ui/icon-map";
import { SERVICES, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";

function ZigzagRow({
  service,
  reversed,
  isActive,
  isCurrent,
}: {
  service: Service;
  reversed: boolean;
  isActive: boolean;
  isCurrent: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const Icon = ICON_MAP[service.icon];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={service.slug}
      className="relative scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      {/* Branch connector from the center spine to this row's icon panel */}
      <span
        className={cn(
          "pointer-events-none absolute top-1/2 hidden h-px -translate-y-1/2 transition-all duration-700 ease-out lg:block",
          reversed ? "left-1/2 w-10 origin-left" : "right-1/2 w-10 origin-right",
          visible ? "scale-x-100" : "scale-x-0",
          isActive ? "bg-primary shadow-[0_0_8px_1px_rgba(34,211,238,0.6)]" : "bg-border-strong"
        )}
        aria-hidden="true"
      />

      {/* Node where the branch meets the spine */}
      <span
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-all duration-500 lg:flex",
          visible ? "scale-100 opacity-100" : "scale-0 opacity-0"
        )}
        aria-hidden="true"
      >
        {isCurrent && (
          <span className="absolute h-3 w-3 animate-ping rounded-full bg-primary/70" />
        )}
        <span
          className={cn(
            "relative h-3 w-3 rounded-full border-2 transition-colors duration-300",
            isActive
              ? "border-primary bg-primary shadow-[0_0_10px_3px_rgba(34,211,238,0.75)]"
              : "border-border-strong bg-card"
          )}
        />
      </span>

      <div
        className={cn(
          "transition-all duration-700 ease-out",
          visible
            ? "translate-x-0 opacity-100"
            : cn("opacity-0", reversed ? "translate-x-10" : "-translate-x-10"),
          reversed && "lg:order-2"
        )}
      >
        <div className="group relative overflow-hidden rounded-3xl border border-border-strong bg-gradient-to-br from-card to-background-alt p-14 transition-transform duration-300 hover:-translate-y-1 sm:p-20">
          <div
            className={cn(
              "absolute h-64 w-64 rounded-full bg-primary/20 blur-3xl transition-opacity duration-500 group-hover:opacity-80",
              reversed ? "-bottom-20 -left-20" : "-top-20 -right-20"
            )}
            aria-hidden="true"
          />
          <Icon
            className="relative mx-auto h-20 w-20 text-primary transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          />
        </div>
      </div>

      <div
        className={cn(
          "transition-all delay-150 duration-700 ease-out",
          visible
            ? "translate-x-0 opacity-100"
            : cn("opacity-0", reversed ? "-translate-x-10" : "translate-x-10"),
          reversed && "lg:order-1"
        )}
      >
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {service.name}
        </h2>
        <p className="mt-3 text-sm font-medium text-primary">{service.definition}</p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5 text-sm text-foreground">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <Button href="/contact" variant="outline" size="md">
            Ask about {service.name}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ServicesZigzag() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const stepCount = SERVICES.length;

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

  let currentIndex = -1;
  SERVICES.forEach((_, index) => {
    const nodeThreshold = index / Math.max(1, stepCount - 1);
    if (progress >= nodeThreshold - 0.02) currentIndex = index;
  });

  return (
    <div ref={containerRef} className="relative space-y-20 sm:space-y-28">
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-border-strong" />
        <div
          ref={lineRef}
          className="absolute inset-x-0 top-0 h-full origin-top bg-primary shadow-[0_0_12px_2px_rgba(34,211,238,0.6)]"
          style={{ transform: "scaleY(0)" }}
        />
      </div>

      {SERVICES.map((service, index) => (
        <ZigzagRow
          key={service.slug}
          service={service}
          reversed={index % 2 === 1}
          isActive={index <= currentIndex}
          isCurrent={index === currentIndex}
        />
      ))}
    </div>
  );
}
