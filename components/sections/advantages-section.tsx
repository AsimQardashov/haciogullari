import { Award, BadgeCheck, Clock3, Ruler, Truck, Wrench } from "lucide-react";
import { AdvantageCard } from "@/components/cards";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";
import { advantageItems, advantagesSectionContent, type AdvantageContent } from "@/lib/home";

const advantageIcons: Record<AdvantageContent["id"], typeof Award> = {
  quality: BadgeCheck,
  experience: Clock3,
  custom: Ruler,
  delivery: Truck,
  installation: Wrench,
  design: Award,
};

export function AdvantagesSection() {
  return (
    <Section id="advantages">
      <Container>
        <Reveal>
          <SectionTitle align="center" {...advantagesSectionContent} />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {advantageItems.map((item, index) => {
            const Icon = advantageIcons[item.id];

            return (
              <Reveal delay={index * 0.06} key={item.id}>
                <AdvantageCard icon={<Icon aria-hidden="true" size={22} strokeWidth={1.6} />} item={item} />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}