import type { ReactNode } from "react";
import type { AdvantageContent } from "@/lib/home";

type AdvantageCardProps = Readonly<{
  item: AdvantageContent;
  icon: ReactNode;
}>;

export function AdvantageCard({ item, icon }: AdvantageCardProps) {
  return (
    <article className="rounded-card border border-border bg-surface p-7 shadow-soft sm:p-8">
      <div className="flex size-12 items-center justify-center rounded-button border border-border text-accent">{icon}</div>
      <h3 className="mt-8 text-2xl font-extrabold leading-tight text-foreground">{item.title}</h3>
      <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
    </article>
  );
}