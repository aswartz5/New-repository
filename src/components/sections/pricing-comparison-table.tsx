"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, Minus } from "lucide-react";
import { PRICING_COMPARISON, TIERS } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function PricingComparisonTable() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollMore, setCanScrollMore] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const update = () => {
      const hasOverflow = el.scrollWidth > el.clientWidth + 1;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setCanScrollMore(hasOverflow && !atEnd);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="mt-16 hidden md:block">
      <h3
        id="plan-comparison-heading"
        className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
      >
        Compare every plan side-by-side
      </h3>
      <p id="plan-comparison-description" className="mt-2 max-w-2xl text-sm text-muted-foreground">
        A full feature-by-feature breakdown of what&apos;s included in Guard, Fortify, and
        Command — so you know exactly what changes as you move up a tier.
      </p>

      <div className="relative mt-6">
        <div
          ref={scrollRef}
          className="overflow-x-auto rounded-2xl border border-border-strong"
        >
          <table
            aria-labelledby="plan-comparison-heading"
            aria-describedby="plan-comparison-description"
            className="w-full min-w-[560px] border-collapse text-left text-sm"
          >
            <thead>
              <tr className="border-b border-border-strong bg-card">
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-card p-4 font-semibold text-foreground"
                >
                  Feature
                </th>
                {TIERS.map((tier) => (
                  <th
                    key={tier.name}
                    scope="col"
                    className={cn(
                      "p-4 text-center font-semibold text-foreground",
                      tier.featured && "bg-primary/10"
                    )}
                  >
                    <span className="flex flex-col items-center gap-1">
                      {tier.name}
                      {tier.featured && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                          Most Popular
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRICING_COMPARISON.map((row, index) => {
                const rowBg = index % 2 === 1 ? "bg-background-alt" : "bg-card";
                return (
                  <tr key={row.feature} className={rowBg}>
                    <th
                      scope="row"
                      className={cn(
                        "sticky left-0 z-10 p-4 font-normal text-muted-foreground",
                        rowBg
                      )}
                    >
                      {row.feature}
                    </th>
                    {TIERS.map((tier) => {
                      const key = tier.name.toLowerCase() as "guard" | "fortify" | "command";
                      const included = row[key];
                      return (
                        <td
                          key={tier.name}
                          className={cn("p-4 text-center", tier.featured && "bg-primary/5")}
                        >
                          {included ? (
                            <>
                              <Check
                                className="mx-auto h-5 w-5 text-primary"
                                aria-hidden="true"
                              />
                              <span className="sr-only">Included</span>
                            </>
                          ) : (
                            <>
                              <Minus
                                className="mx-auto h-4 w-4 text-muted-foreground/40"
                                aria-hidden="true"
                              />
                              <span className="sr-only">Not included</span>
                            </>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {canScrollMore && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex w-16 items-center justify-end rounded-r-2xl bg-gradient-to-l from-background via-background/80 to-transparent pr-1.5 sm:hidden">
            <ChevronRight className="h-4 w-4 animate-pulse text-primary" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  );
}
