import Image from "next/image";
import type { CategoryContent } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type CategoryCardProps = Readonly<{
  item: CategoryContent;
  image: SiteImage;
  index: number;
}>;

export function CategoryCard({ item, image, index }: CategoryCardProps) {
  return (
    <article className="group relative min-h-[430px] overflow-hidden rounded-image bg-foreground text-surface sm:min-h-[500px]">
      <Image
        alt={image.alt}
        className="object-cover transition duration-500 ease-premium group-hover:scale-105"
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        src={image.src}
      />
      <div className="absolute inset-0 bg-ink/30" />
      <div className="absolute inset-x-0 bottom-0 bg-ink/62 p-6 sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-surface/58">0{index + 1}</p>
        <h3 className="mt-3 text-2xl font-extrabold text-surface sm:text-3xl">{item.title}</h3>
        <p className="mt-3 max-w-md text-sm leading-7 text-surface/76">{item.description}</p>
      </div>
    </article>
  );
}