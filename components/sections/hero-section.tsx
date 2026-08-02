"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/buttons";
import { Container } from "@/components/ui";
import { heroContent } from "@/lib/home";
import { motionDurations, premiumEase } from "@/lib/motion";
import type { SiteImage } from "@/types/image";

type HeroSectionProps = {
  image: SiteImage;
};

const blurDataUrl =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTYnIGhlaWdodD0nOScgdmlld0JveD0nMCAwIDE2IDknIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc+PHJlY3Qgd2lkdGg9JzE2JyBoZWlnaHQ9JzknIGZpbGw9JyNmYWY5ZjYnLz48cmVjdCB3aWR0aD0nMTYnIGhlaWdodD0nOScgZmlsbD0nI2IwOGQ1NycgZmlsbC1vcGFjaXR5PScwLjE4Jy8+PC9zdmc+";

const revealTransition = {
  duration: motionDurations.slow,
  ease: premiumEase,
};

export function HeroSection({ image }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-foreground text-surface" id="top">
      <motion.div
        animate={{ scale: 1.04 }}
        className="absolute inset-0"
        initial={{ scale: 1 }}
        transition={{ duration: 18, ease: "linear" }}
      >
        <Image
          alt={image.alt}
          className="object-cover"
          fill
          placeholder="blur"
          blurDataURL={blurDataUrl}
          priority
          quality={92}
          sizes="100vw"
          src={image.src}
        />
      </motion.div>

      <div className="absolute inset-0 bg-ink/58" />
      <div className="absolute inset-y-0 left-0 w-full bg-ink/36 backdrop-blur-[1px] lg:w-2/3" />

      <Container className="relative z-10 flex min-h-screen items-end pb-16 pt-32 sm:pb-20 lg:items-center lg:pb-0 lg:pt-28">
        <div className="max-w-5xl [text-shadow:0_18px_48px_rgb(0_0_0_/_0.42)]">
          <motion.p
            className="mb-6 text-sm font-semibold uppercase tracking-[0.28em] text-accent sm:text-base"
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={revealTransition}
          >
            {heroContent.eyebrow}
          </motion.p>

          <h1 className="max-w-4xl text-5xl font-extrabold leading-[0.98] tracking-normal text-surface sm:text-7xl lg:text-8xl">
            {heroContent.headingLines.map((line, index) => (
              <motion.span
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="block"
                initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
                key={line}
                transition={{ ...revealTransition, delay: 0.12 + index * 0.1 }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 max-w-2xl text-base leading-8 text-surface/88 sm:text-lg"
            initial={{ opacity: 0, y: 22 }}
            transition={{ ...revealTransition, delay: 0.34 }}
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            transition={{ ...revealTransition, delay: 0.44 }}
          >
            <ButtonLink className="bg-surface text-foreground hover:bg-surface-muted" href={heroContent.primaryAction.href}>
              {heroContent.primaryAction.label}
            </ButtonLink>
            <ButtonLink
              className="border-surface/42 text-surface hover:border-surface hover:bg-surface/10"
              href={heroContent.secondaryAction.href}
              variant="secondary"
            >
              {heroContent.secondaryAction.label}
            </ButtonLink>
          </motion.div>
        </div>

        <motion.a
          animate={{ opacity: 1, y: 0 }}
          aria-label="Növbəti bölməyə keç"
          className="absolute bottom-6 right-5 hidden items-center gap-3 text-sm font-semibold text-surface/72 transition hover:text-surface sm:right-8 lg:flex lg:right-10"
          href="#categories"
          initial={{ opacity: 0, y: 12 }}
          transition={{ ...revealTransition, delay: 0.56 }}
        >
          <span>Scroll</span>
          <span className="flex size-10 items-center justify-center rounded-full border border-surface/32">
            <ArrowDown aria-hidden="true" size={18} strokeWidth={1.6} />
          </span>
        </motion.a>
      </Container>
    </section>
  );
}