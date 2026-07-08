import { SITE_NAME } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function SiteLogo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logo/Crossguard_Logo.svg"
      alt={SITE_NAME}
      width={132}
      height={36}
      className={cn("h-9 w-auto", className)}
    />
  );
}
