import { ICON_MAP } from "@/components/ui/icon-map";
import { DIFFERENTIATORS } from "@/lib/content";
import Reveal from "@/components/ui/reveal";

export default function Differentiators() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      {DIFFERENTIATORS.map((item, index) => {
        const Icon = ICON_MAP[item.icon];
        return (
          <Reveal key={item.title} delay={index * 80}>
            <div className="group flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-110">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
