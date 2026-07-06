"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronRight, Minus } from "lucide-react";
import { PRICING_COMPARISON, TIERS } from "@/lib/content";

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
    <div className="relative mt-10">
      <div
        ref={scrollRef}
        className="overflow-x-auto rounded-2xl border border-border-strong"
      >
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <caption className="sr-only">
            Feature comparison across the Guard, Fortify, and Command plans
          </caption>
          <thead>
            <tr className="border-b border-border bg-card">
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
                  className="p-4 text-center font-semibold text-foreground"
                >
                  {tier.name}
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
                    className={`sticky left-0 z-10 p-4 font-normal text-muted-foreground ${rowBg}`}
                  >
                    {row.feature}
                  </th>
                  <td className="p-4 text-center">
                    {row.guard ? (
                      <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
                    ) : (
                      <Minus
                        className="mx-auto h-4 w-4 text-muted-foreground/40"
                        aria-label="Not included"
                      />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.fortify ? (
                      <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
                    ) : (
                      <Minus
                        className="mx-auto h-4 w-4 text-muted-foreground/40"
                        aria-label="Not included"
                      />
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {row.command ? (
                      <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
                    ) : (
                      <Minus
                        className="mx-auto h-4 w-4 text-muted-foreground/40"
                        aria-label="Not included"
                      />
                    )}
                  </td>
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
  );
}
