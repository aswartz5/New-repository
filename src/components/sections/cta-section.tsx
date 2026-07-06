import { ArrowRight, ClipboardCheck } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export default function CTASection({
  title,
  description,
  primaryLabel = "Get Your Free IT Assessment",
  primaryHref = "/assessment",
  secondaryLabel = "Talk to Our Team",
  secondaryHref = "/contact",
  variant = "default",
  className,
}: {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "default" | "compact";
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <Container>
        <Reveal>
          <div className="bg-glow relative rounded-3xl border border-border-strong bg-card px-6 py-14 text-center sm:px-12 sm:py-16">
            <h2 className="text-balance mx-auto max-w-2xl text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h2>
            {description && variant === "default" && (
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href={primaryHref}
                variant="primary"
                size="lg"
                icon={<ClipboardCheck className="h-5 w-5" aria-hidden="true" />}
              >
                {primaryLabel}
              </Button>
              <Button
                href={secondaryHref}
                variant="outline"
                size="lg"
                icon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              >
                {secondaryLabel}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
