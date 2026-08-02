import Image from "next/image";
import type { SiteImage } from "@/types/image";
import { cn } from "@/lib/utils";

type SiteLogoProps = Readonly<{
  image: SiteImage;
  className?: string;
  markClassName?: string;
}>;

export function SiteLogo({ image, className, markClassName }: SiteLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative size-12 shrink-0 overflow-hidden rounded-full border border-accent/30 bg-surface shadow-soft",
          markClassName,
        )}
      >
        <Image alt={image.alt} className="object-cover" fill sizes="48px" src={image.src} />
      </span>
      <span className="inline-flex flex-col">
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-accent">Hacıoğulları</span>
        <span className="text-base font-extrabold tracking-[0.18em] text-foreground transition group-hover:text-accent">
          Mebel Fabriki
        </span>
      </span>
    </span>
  );
}