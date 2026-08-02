import { CollectionCard } from "@/components/cards";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";
import { collectionItems, collectionsSectionContent } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type FeaturedCollection = Readonly<{
  id: string;
  image: SiteImage;
}>;

type FeaturedCollectionSectionProps = Readonly<{
  images: FeaturedCollection[];
}>;

export function FeaturedCollectionSection({ images }: FeaturedCollectionSectionProps) {
  return (
    <Section id="collections" tone="muted">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <Reveal>
            <SectionTitle {...collectionsSectionContent} />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-2xl text-base leading-8 text-muted lg:ml-auto">
              Kolleksiyalar hazır məhsul kataloqu kimi deyil, material, forma və ölçü yanaşmasını göstərən seçilmiş işlər kimi təqdim olunur.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {collectionItems.map((item, index) => {
            const collectionImage = images.find((image) => image.id === `${item.category}-${item.imageIndex}`)?.image;

            if (!collectionImage) {
              return null;
            }

            return (
              <Reveal delay={index * 0.08} key={item.title}>
                <CollectionCard image={collectionImage} item={item} />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}