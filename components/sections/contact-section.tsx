import { Facebook, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactCard } from "@/components/cards";
import { Container, Reveal, Section, SectionTitle } from "@/components/ui";
import { contactItems, contactSectionContent, type ContactContent } from "@/lib/home";

const contactIcons: Record<ContactContent["id"], typeof Phone> = {
  phone: Phone,
  whatsapp: MessageCircle,
  instagram: Instagram,
  facebook: Facebook,
  address: MapPin,
};

export function ContactSection() {
  return (
    <Section id="contact" tone="surface">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionTitle {...contactSectionContent} />
              <div className="mt-10 rounded-card border border-border bg-surface-muted p-7 sm:p-8">
                <div className="flex size-12 items-center justify-center rounded-button border border-border text-accent">
                  <MapPin aria-hidden="true" size={22} strokeWidth={1.6} />
                </div>
                <h3 className="mt-8 text-2xl font-extrabold text-foreground">{contactSectionContent.mapTitle}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{contactSectionContent.mapDescription}</p>
                <a
                  className="mt-6 inline-flex text-sm font-semibold text-accent underline-offset-8 transition hover:text-foreground hover:underline"
                  href="https://www.google.com/maps/search/?api=1&query=4b%20%C6%8Fbd%C3%BCl%C9%99z%C9%99l%20D%C9%99mir%C3%A7izad%C9%99%20k%C3%BC%C3%A7%C9%99si%2C%20Bak%C4%B1%2C%20Az%C9%99rbaycan"
                  rel="noreferrer"
                  target="_blank"
                >
                  Xəritədə aç
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            {contactItems.map((item, index) => {
              const Icon = contactIcons[item.id];

              return (
                <Reveal delay={index * 0.06} key={item.id}>
                  <ContactCard icon={<Icon aria-hidden="true" size={22} strokeWidth={1.6} />} item={item} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}