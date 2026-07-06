import { Check, Minus } from "lucide-react";
import { PRICING_COMPARISON, TIERS } from "@/lib/content";

export default function PricingComparisonTable() {
  return (
    <div className="mt-10 overflow-x-auto rounded-2xl border border-border-strong">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Feature comparison across the Guard, Fortify, and Command plans
        </caption>
        <thead>
          <tr className="border-b border-border bg-card">
            <th scope="col" className="p-4 font-semibold text-foreground">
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
          {PRICING_COMPARISON.map((row, index) => (
            <tr
              key={row.feature}
              className={index % 2 === 1 ? "bg-background-alt" : undefined}
            >
              <th scope="row" className="p-4 font-normal text-muted-foreground">
                {row.feature}
              </th>
              <td className="p-4 text-center">
                {row.guard ? (
                  <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
                ) : (
                  <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" aria-label="Not included" />
                )}
              </td>
              <td className="p-4 text-center">
                {row.fortify ? (
                  <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
                ) : (
                  <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" aria-label="Not included" />
                )}
              </td>
              <td className="p-4 text-center">
                {row.command ? (
                  <Check className="mx-auto h-5 w-5 text-primary" aria-label="Included" />
                ) : (
                  <Minus className="mx-auto h-4 w-4 text-muted-foreground/40" aria-label="Not included" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
