import { Gallery } from "@/components/gallery";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";
import { gallerySectionContent } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type GallerySectionProps = Readonly<{
  images: SiteImage[];
}>;

export function GallerySection({ images }: GallerySectionProps) {
  return (
    <Section id="gallery" tone="surface">
      <Container>
        <Reveal>
          <SectionTitle align="center" {...gallerySectionContent} />
        </Reveal>

        <Reveal className="mt-14" delay={0.1}>
          <Gallery images={images} />
        </Reveal>
      </Container>
    </Section>
  );
}