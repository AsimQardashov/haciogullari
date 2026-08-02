import Image from "next/image";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";
import { aboutSectionContent } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type AboutSectionProps = Readonly<{
  image: SiteImage;
}>;

export function AboutSection({ image }: AboutSectionProps) {
  return (
    <Section id="about" tone="surface">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="relative min-h-[520px] overflow-hidden rounded-image bg-surface-muted sm:min-h-[620px] lg:min-h-[700px]">
              <Image
                alt={image.alt}
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 54vw, 100vw"
                src={image.src}
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionTitle
                description={aboutSectionContent.description}
                eyebrow={aboutSectionContent.eyebrow}
                title={aboutSectionContent.title}
              />
            </Reveal>

            <div className="mt-8 space-y-5">
              {aboutSectionContent.paragraphs.map((paragraph, index) => (
                <Reveal delay={0.08 + index * 0.06} key={paragraph}>
                  <p className="text-base leading-8 text-muted">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.22}>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {aboutSectionContent.details.map((detail) => (
                  <div className="border-l border-accent/60 pl-4" key={detail}>
                    <p className="text-sm font-semibold text-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}