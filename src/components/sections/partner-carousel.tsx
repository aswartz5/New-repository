import Image from "next/image";

const PARTNERS = [
  {
    name: "Microsoft",
    src: "/images/partners/processed/Microsoft-logo_rgb_c-gray-768x344.png",
    width: 539,
    height: 116,
  },
  {
    name: "Dell Technologies",
    src: "/images/partners/processed/Dell_Technologies_logo.png",
    width: 1024,
    height: 131,
  },
  {
    name: "Huntress",
    src: "/images/partners/processed/Huntress Primary Logo - Black.png",
    width: 3520,
    height: 850,
  },
  {
    name: "Check Point",
    src: "/images/partners/processed/Check-Point-2025-logo-reversed.png",
    width: 1311,
    height: 277,
  },
  {
    name: "NinjaOne",
    src: "/images/partners/processed/ninjaOne-logo-blue.png",
    width: 2400,
    height: 496,
  },
  {
    name: "TD SYNNEX",
    src: "/images/partners/processed/TD SYNNEX_Logo_Color_RGB.png",
    width: 3833,
    height: 739,
  },
];

function LogoRow({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={ariaHidden}>
      {PARTNERS.map((partner) => (
        <Image
          key={partner.name}
          src={partner.src}
          alt={partner.name}
          width={partner.width}
          height={partner.height}
          className="h-7 w-auto shrink-0 object-contain opacity-45 grayscale brightness-0 invert transition-opacity duration-300 hover:opacity-80 sm:h-8"
        />
      ))}
    </div>
  );
}

export default function PartnerCarousel() {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        <LogoRow />
        <LogoRow ariaHidden />
      </div>
    </div>
  );
}
