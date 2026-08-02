import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import type { ContactContent } from "@/lib/home";

type ContactCardProps = Readonly<{
  item: ContactContent;
  icon: ReactNode;
}>;

export function ContactCard({ item, icon }: ContactCardProps) {
  const content = (
    <>
      <div className="flex size-12 items-center justify-center rounded-button border border-border text-accent">{icon}</div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">{item.label}</p>
        <p className="mt-2 text-lg font-extrabold leading-snug text-foreground">{item.value}</p>
      </div>
      {item.href ? <ExternalLink aria-hidden="true" className="ml-auto text-accent" size={18} strokeWidth={1.6} /> : null}
    </>
  );

  if (item.href) {
    return (
      <a
        className="flex items-center gap-5 rounded-card border border-border bg-surface p-6 shadow-soft transition duration-300 ease-premium hover:border-accent/60 hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        href={item.href}
        rel={item.newTab ? "noreferrer" : undefined}
        target={item.newTab ? "_blank" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <article className="flex items-center gap-5 rounded-card border border-border bg-surface p-6 shadow-soft">
      {content}
    </article>
  );
}