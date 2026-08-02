import { Container, Counter, Reveal, Section, SectionTitle } from "@/components/ui";
import { statisticItems, statisticsSectionContent } from "@/lib/home";

export function StatisticsSection() {
  return (
    <Section id="statistics" tone="muted">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <SectionTitle {...statisticsSectionContent} />
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {statisticItems.map((item, index) => (
              <Reveal delay={index * 0.06} key={item.label}>
                <article className="rounded-card border border-border bg-surface p-7 shadow-soft sm:p-8">
                  <p className="text-5xl font-extrabold leading-none text-foreground sm:text-6xl">
                    <Counter suffix={item.suffix} value={item.value} />
                  </p>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-muted">{item.label}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}