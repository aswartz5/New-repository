"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import { ICON_MAP } from "@/components/ui/icon-map";
import { SERVICES } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function ServicesConsole() {
  const [activeSlug, setActiveSlug] = useState<string>(SERVICES[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSlug(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    SERVICES.forEach((service) => {
      const el = document.getElementById(service.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
      <nav aria-label="Jump to service" className="hidden lg:block">
        <div className="sticky top-28 rounded-2xl border border-border-strong bg-card p-3">
          <p className="px-3 pb-2 pt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground/70">
            Systems monitored
          </p>
          <ul className="space-y-0.5">
            {SERVICES.map((service) => {
              const isActive = activeSlug === service.slug;
              return (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                      isActive
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-background-alt hover:text-foreground"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        isActive ? "bg-success animate-pulse" : "bg-muted-foreground/30"
                      )}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{service.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 flex items-center gap-2 border-t border-border px-3 pt-3 font-mono text-[10px] tracking-wide text-success/80">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            24/7 SOC coverage — active
          </p>
        </div>
      </nav>

      <div className="space-y-6">
        {SERVICES.map((service) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <Reveal key={service.slug}>
              <div
                id={service.slug}
                className="scroll-mt-28 rounded-2xl border border-border-strong bg-card p-7 transition-colors duration-200 sm:p-9"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      {service.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-primary">{service.definition}</p>
                  </div>
                </div>

                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-xl border border-border-strong bg-background-alt p-3.5 text-sm text-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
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
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
