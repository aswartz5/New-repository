import { STATS } from "@/lib/content";
import AnimatedStat from "@/components/sections/animated-stat";

export default function StatsBar() {
  return (
    <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
      {STATS.map((stat) => (
        <div key={stat.label} className="text-center">
          <dt className="sr-only">{stat.label}</dt>
          <dd className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            <AnimatedStat value={stat.value} />
          </dd>
          <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
        </div>
      ))}
    </dl>
  );
}
