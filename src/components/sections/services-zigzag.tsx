"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import { ICON_MAP } from "@/components/ui/icon-map";
import { SERVICES, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";

function ZigzagRow({ service, reversed }: { service: Service; reversed: boolean }) {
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
      className="scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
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
  return (
    <div className="space-y-20 sm:space-y-28">
      {SERVICES.map((service, index) => (
        <ZigzagRow key={service.slug} service={service} reversed={index % 2 === 1} />
      ))}
    </div>
  );
}
