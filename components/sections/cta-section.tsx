import Image from "next/image";
import { ButtonLink } from "@/components/buttons";
import { Container, Reveal, Section } from "@/components/ui";
import { ctaSectionContent } from "@/lib/home";
import type { SiteImage } from "@/types/image";

type CtaSectionProps = Readonly<{
  image: SiteImage;
}>;

export function CtaSection({ image }: CtaSectionProps) {
  return (
    <Section className="py-0" id="project-request" tone="surface">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-image bg-foreground px-6 py-20 text-surface sm:px-10 lg:px-16 lg:py-28">
            <Image
              alt={image.alt}
              className="object-cover opacity-42"
              fill
              sizes="(min-width: 1024px) 1400px, 100vw"
              src={image.src}
            />
            <div className="absolute inset-0 bg-ink/48" />
            <div className="relative max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">{ctaSectionContent.eyebrow}</p>
              <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-normal text-surface sm:text-5xl lg:text-6xl">
                {ctaSectionContent.title}
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-surface/78 sm:text-lg">{ctaSectionContent.description}</p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <ButtonLink className="bg-surface text-foreground hover:bg-surface-muted" href={ctaSectionContent.primaryAction.href}>
                  {ctaSectionContent.primaryAction.label}
                </ButtonLink>
                <ButtonLink
                  className="border-surface/42 text-surface hover:border-surface hover:bg-surface/10"
                  href={ctaSectionContent.secondaryAction.href}
                  variant="secondary"
                >
                  {ctaSectionContent.secondaryAction.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}