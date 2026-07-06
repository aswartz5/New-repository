import Image from "next/image";
import { Quote } from "lucide-react";
import { FOUNDER_QUOTE } from "@/lib/content";
import Reveal from "@/components/ui/reveal";

export default function FounderQuote() {
  return (
    <Reveal className="mx-auto max-w-3xl">
      <figure className="rounded-2xl border border-border-strong bg-card p-8 text-center sm:p-12">
        <Quote className="mx-auto h-8 w-8 text-primary" aria-hidden="true" />
        <blockquote className="mt-6 text-balance text-xl leading-relaxed text-foreground sm:text-2xl">
          &ldquo;{FOUNDER_QUOTE.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-8 flex flex-col items-center gap-3">
          <Image
            src="/images/logo/shield-icon-square.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full border border-border-strong bg-background object-contain p-2"
          />
          <div>
            <p className="text-sm font-semibold text-foreground">{FOUNDER_QUOTE.name}</p>
            <p className="text-xs text-muted-foreground">{FOUNDER_QUOTE.role}</p>
          </div>
        </figcaption>
      </figure>
    </Reveal>
  );
}
