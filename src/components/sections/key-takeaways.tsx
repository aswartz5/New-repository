import { ListChecks } from "lucide-react";

export default function KeyTakeaways({ points }: { points: string[] }) {
  if (points.length === 0) return null;

  return (
    <div className="mb-8 rounded-2xl border border-border-strong bg-card p-6 sm:p-7">
      <div className="flex items-center gap-2.5">
        <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 className="text-base font-bold tracking-tight text-foreground">Key Takeaways</h2>
      </div>
      <ul className="mt-4 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3 text-base leading-relaxed text-muted-foreground">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
