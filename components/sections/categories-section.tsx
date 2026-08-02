import { CategoryCard } from "@/components/cards";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";
import { categoriesSectionContent, categoryItems } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type CategoriesSectionProps = Readonly<{
  images: Record<string, SiteImage>;
}>;

export function CategoriesSection({ images }: CategoriesSectionProps) {
  return (
    <Section id="categories">
      <Container>
        <Reveal>
          <SectionTitle {...categoriesSectionContent} />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {categoryItems.map((item, index) => (
            <Reveal delay={index * 0.06} key={item.category}>
              <CategoryCard image={images[item.category]} index={index} item={item} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}