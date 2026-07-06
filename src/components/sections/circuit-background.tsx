import { cn } from "@/lib/utils";

const LEFT_TRACES = [
  "M20,90 H150 V180 H260",
  "M20,260 H110 V340 H230 V410",
  "M40,470 H180 V530",
  "M10,150 V230 H90",
  "M60,40 V100",
];

const RIGHT_TRACES = LEFT_TRACES.map((d) =>
  d.replace(/([MHV])(-?\d+(?:\.\d+)?)/g, (_match, cmd: string, num: string) => {
    if (cmd === "V") return `${cmd}${num}`;
    return `${cmd}${1440 - parseFloat(num)}`;
  })
);

const LEFT_NODES = [
  { cx: 150, cy: 90 },
  { cx: 260, cy: 180 },
  { cx: 230, cy: 410 },
  { cx: 180, cy: 530 },
  { cx: 90, cy: 230 },
  { cx: 60, cy: 40 },
];

const RIGHT_NODES = LEFT_NODES.map((n) => ({ cx: 1440 - n.cx, cy: n.cy }));

const NODES = [...LEFT_NODES, ...RIGHT_NODES];
const TRACES = [...LEFT_TRACES, ...RIGHT_TRACES];

export default function CircuitBackground({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    >
      {TRACES.map((d, index) => (
        <path
          key={d + index}
          d={d}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.16"
        />
      ))}
      {NODES.map((node, index) => (
        <circle
          key={`${node.cx}-${node.cy}`}
          cx={node.cx}
          cy={node.cy}
          r="4"
          fill="var(--color-primary)"
          opacity="0.45"
          className="animate-pulse"
          style={{ animationDelay: `${index * 300}ms`, animationDuration: "3.5s" }}
        />
      ))}
    </svg>
  );
}
