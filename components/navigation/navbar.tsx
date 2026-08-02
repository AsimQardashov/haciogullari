"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteLogo } from "@/components/brand/site-logo";
import { ButtonLink } from "@/components/buttons";
import { Container } from "@/components/ui";
import { navigationItems } from "@/lib/home";
import { cn } from "@/lib/utils";
import type { SiteImage } from "@/types/image";

type NavbarProps = Readonly<{
  logoImage: SiteImage;
}>;

export function Navbar({ logoImage }: NavbarProps) {
  const [activeHref, setActiveHref] = useState<string>(navigationItems[0].href);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24);

      const viewportAnchor = window.scrollY + window.innerHeight * 0.38;
      const currentItem = [...navigationItems].reverse().find((item) => {
        const section = document.querySelector(item.href);

        return section instanceof HTMLElement && section.offsetTop <= viewportAnchor;
      });

      if (currentItem) {
        setActiveHref(currentItem.href);
      }
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition duration-300 ease-premium",
        isScrolled ? "border-b border-border/80 bg-background/90 shadow-soft backdrop-blur-2xl" : "bg-transparent",
      )}
    >
      <Container className={cn("flex items-center justify-between gap-8 transition-all duration-300 ease-premium", isScrolled ? "min-h-16 py-2" : "min-h-20 py-4")}>
        <a aria-label="Hacıoğulları Mebel Fabriki ana səhifə" className="group inline-flex" href="#top">
          <SiteLogo image={logoImage} markClassName={cn("transition-all duration-300 ease-premium", isScrolled ? "size-10" : "size-12")} />
        </a>

        <nav aria-label="Əsas naviqasiya" className="hidden items-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <a
              aria-current={activeHref === item.href ? "page" : undefined}
              className={cn(
                "text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                activeHref === item.href ? "text-accent" : "text-foreground/78 hover:text-foreground",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink className="min-h-11 px-5" href="#contact">
            Əlaqə saxla
          </ButtonLink>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Menyunu bağla" : "Menyunu aç"}
          className="inline-flex size-11 items-center justify-center rounded-button border border-border bg-surface/72 text-foreground backdrop-blur-md transition hover:border-foreground lg:hidden"
          onClick={() => setIsMenuOpen((current) => !current)}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" size={20} strokeWidth={1.7} /> : <Menu aria-hidden="true" size={20} strokeWidth={1.7} />}
        </button>
      </Container>

      <div
        aria-hidden={!isMenuOpen}
        className={cn(
          "grid border-b border-border bg-background/96 backdrop-blur-xl transition-all duration-300 ease-premium lg:hidden",
          isMenuOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0",
        )}
        id="mobile-navigation"
      >
        <Container className="overflow-hidden">
          <nav aria-label="Mobil naviqasiya" className="flex flex-col gap-1 py-4">
            {navigationItems.map((item) => (
              <a
                aria-current={activeHref === item.href ? "page" : undefined}
                className={cn(
                  "rounded-button px-2 py-3 text-base font-semibold transition hover:text-accent",
                  activeHref === item.href ? "text-accent" : "text-foreground",
                )}
                href={item.href}
                key={item.href}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
              >
                {item.label}
              </a>
            ))}
            <ButtonLink
              className="mt-3 w-full"
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              Əlaqə saxla
            </ButtonLink>
          </nav>
        </Container>
      </div>
    </header>
  );
}