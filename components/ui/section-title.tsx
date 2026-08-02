import { cn } from "@/lib/utils";

type SectionTitleProps = Readonly<{
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}>;

export function SectionTitle({ eyebrow, title, description, align = "left", className }: SectionTitleProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-normal text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? <p className="mt-6 text-base leading-8 text-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}