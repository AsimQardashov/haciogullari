import { ProductionVideoGrid } from "@/components/video";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";

type ProductionVideo = Readonly<{
  id: string;
  src: string;
  title: string;
}>;

type ProductionSectionProps = Readonly<{
  videos: ProductionVideo[];
}>;

export function ProductionSection({ videos }: ProductionSectionProps) {
  return (
    <Section className="bg-[#FAF8F5]" id="production">
      <Container>
        <Reveal>
          <SectionTitle
            align="center"
            eyebrow="İstehsal"
            title="İstehsal Prosesimiz"
            description="Keyfiyyət hər detalda başlayır. Mebellərimizin hazırlanma prosesindən qısa görüntülər."
          />
        </Reveal>

        <Reveal className="mt-14" delay={0.08}>
          <div className="rounded-card border border-border bg-surface/70 p-4 shadow-soft sm:p-6 lg:p-8">
            <ProductionVideoGrid videos={videos} />
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mx-auto mt-16 max-w-2xl text-center">
            <div className="mx-auto mb-8 h-px w-16 bg-accent" />
            <blockquote className="text-2xl font-extrabold leading-tight text-foreground sm:text-3xl">
              Keyfiyyət təsadüf deyil.
              <br />
              O, peşəkarlığın nəticəsidir.
            </blockquote>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}