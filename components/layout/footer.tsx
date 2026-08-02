import { SiteLogo } from "@/components/brand/site-logo";
import { BackToTop } from "@/components/navigation/back-to-top";
import { SocialLinks } from "@/components/navigation/social-links";
import { Container } from "@/components/ui";
import { footerContent, navigationItems } from "@/lib/home";
import { siteConfig } from "@/lib/site";
import type { SiteImage } from "@/types/image";

type FooterProps = Readonly<{
  logoImage: SiteImage;
}>;

export function Footer({ logoImage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-12">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start">
          <div className="max-w-xl">
            <a aria-label="Hacıoğulları Mebel Fabriki ana səhifə" className="group inline-flex" href="#top">
              <SiteLogo image={logoImage} markClassName="size-14" />
            </a>
            <p className="mt-6 text-sm leading-7 text-muted">{footerContent.description}</p>
          </div>

          <div className="flex flex-col gap-6 lg:items-end">
            <nav aria-label="Footer naviqasiya" className="flex flex-wrap gap-x-6 gap-y-3 lg:justify-end">
              {navigationItems.map((item) => (
                <a className="text-sm font-semibold text-muted transition hover:text-foreground" href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <SocialLinks />
              <BackToTop />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. {footerContent.copyright}
          </p>
          <a className="font-semibold transition hover:text-foreground" href={siteConfig.url} rel="noreferrer" target="_blank">
            haciogullari.az
          </a>
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-muted/78">{footerContent.demoNotice}</p>
      </Container>
    </footer>
  );
}