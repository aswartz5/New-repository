import { ShieldCheck, BadgeCheck, Lock, Server } from "lucide-react";

const BADGES = [
  { label: "24/7 SOC-Backed EDR", icon: ShieldCheck },
  { label: "HIPAA & CMMC Aligned", icon: BadgeCheck },
  { label: "Cyber-Insurance Ready", icon: Lock },
  { label: "99.9% Uptime SLA", icon: Server },
];

export default function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {BADGES.map((badge) => (
        <div
          key={badge.label}
          className="flex items-center gap-2 rounded-full border border-border-strong bg-card px-4 py-2 text-xs font-medium text-muted-foreground sm:text-sm"
        >
          <badge.icon className="h-4 w-4 text-primary" aria-hidden="true" />
          {badge.label}
        </div>
      ))}
    </div>
  );
}
