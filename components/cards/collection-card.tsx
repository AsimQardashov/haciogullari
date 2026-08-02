import Image from "next/image";
import type { CollectionContent } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type CollectionCardProps = Readonly<{
  item: CollectionContent;
  image: SiteImage;
}>;

export function CollectionCard({ item, image }: CollectionCardProps) {
  return (
    <article className="group overflow-hidden rounded-card border border-border bg-surface shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted sm:aspect-[16/11] lg:aspect-[4/5]">
        <Image
          alt={image.alt}
          className="object-cover transition duration-500 ease-premium group-hover:scale-105"
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          src={image.src}
        />
      </div>
      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">{item.material}</p>
        <h3 className="mt-4 text-2xl font-extrabold leading-tight text-foreground">{item.title}</h3>
        <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
      </div>
    </article>
  );
}