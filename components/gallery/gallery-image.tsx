import Image from "next/image";
import type { SiteImage } from "@/types/image";

type GalleryImageProps = Readonly<{
  image: SiteImage;
  index: number;
  onSelect: () => void;
}>;

const aspectClassNames = ["aspect-[4/5]", "aspect-[5/4]", "aspect-square", "aspect-[3/4]"] as const;

export function GalleryImage({ image, index, onSelect }: GalleryImageProps) {
  return (
    <button
      aria-label={`${image.alt} şəklini böyüt`}
      className="group mb-5 block w-full overflow-hidden rounded-image bg-surface-muted text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      onClick={onSelect}
      type="button"
    >
      <span className={`relative block ${aspectClassNames[index % aspectClassNames.length]}`}>
        <Image
          alt={image.alt}
          className="object-cover transition duration-500 ease-premium group-hover:scale-105"
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={image.src}
        />
        <span className="absolute inset-0 bg-ink/0 transition duration-300 group-hover:bg-ink/18" />
      </span>
    </button>
  );
}