import { CheckCircle2, Phone } from "lucide-react";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import PricingComparisonTable from "@/components/sections/pricing-comparison-table";
import { TIERS } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function PricingTiers({
  showVoipBanner = true,
  showComparisonTable = false,
}: {
  showVoipBanner?: boolean;
  showComparisonTable?: boolean;
}) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
        {TIERS.map((tier, index) => (
          <Reveal key={tier.name} delay={index * 90} className="h-full">
            <div
              id={tier.name.toLowerCase()}
              className={cn(
                "relative flex h-full scroll-mt-24 flex-col rounded-2xl border bg-card p-8 transition-all duration-200 hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]",
                tier.featured
                  ? "border-primary shadow-[0_0_0_1px_var(--color-primary),0_20px_60px_-20px_rgba(34,211,238,0.35)] lg:-translate-y-3 hover:-translate-y-1 lg:hover:-translate-y-4"
                  : "border-border-strong hover:border-primary hover:-translate-y-1"
              )}
            >
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {tier.price} &middot; {tier.priceNote}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {tier.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-border pt-6">
                <Button
                  href="/contact"
                  variant={tier.featured ? "primary" : "secondary"}
                  size="lg"
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {showComparisonTable && <PricingComparisonTable />}

      {showVoipBanner && (
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-strong bg-card p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-foreground">Need reliable business phones?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                We also provide fully managed, crystal-clear VoIP phone systems tailored for your
                team.
              </p>
            </div>
          </div>
          <Button href="/contact" variant="primary" size="md" className="w-full sm:w-auto">
            Ask About VoIP
          </Button>
        </div>
      )}
    </div>
  );
}
