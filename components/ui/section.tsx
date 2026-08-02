import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "default" | "muted" | "surface";

type SectionProps = {
  children: ReactNode;
  className?: string;
  tone?: SectionTone;
} & ComponentPropsWithoutRef<"section">;

const toneClassName: Record<SectionTone, string> = {
  default: "bg-background",
  muted: "bg-surface-muted",
  surface: "bg-surface",
};

export function Section({ children, className, tone = "default", ...props }: SectionProps) {
  return (
    <section className={cn("py-20 sm:py-24 lg:py-32", toneClassName[tone], className)} {...props}>
      {children}
    </section>
  );
}