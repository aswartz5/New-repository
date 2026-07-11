import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ICON_MAP } from "@/components/ui/icon-map";
import type { Service } from "@/lib/content";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = ICON_MAP[service.icon];

  return (
    <Link
      href={`/services#${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border-strong bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.3)]"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-foreground">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {service.shortDescription}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        Learn more
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
