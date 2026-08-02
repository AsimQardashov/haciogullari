"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motionDurations, premiumEase } from "@/lib/motion";
import type { SiteImage } from "@/types/image";
import { GalleryImage } from "./gallery-image";

type GalleryProps = Readonly<{
  images: SiteImage[];
}>;

export function Gallery({ images }: GalleryProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedImage = selectedIndex === null ? null : images[selectedIndex];
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex + 1) % images.length));
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((currentIndex) =>
          currentIndex === null ? currentIndex : (currentIndex - 1 + images.length) % images.length,
        );
      }
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [images.length, selectedIndex]);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
        {images.map((image, index) => (
          <GalleryImage image={image} index={index} key={image.id} onSelect={() => setSelectedIndex(index)} />
        ))}
      </div>

      {isMounted
        ? createPortal(
          <AnimatePresence>
            {selectedImage ? (
              <motion.div
                aria-label="Qalereya şəkli"
                aria-modal="true"
                className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/88 p-4 backdrop-blur-sm sm:p-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedIndex(null)}
                role="dialog"
                transition={{ duration: motionDurations.fast, ease: premiumEase }}
              >
                <motion.button
                  ref={closeButtonRef}
                  aria-label="Qalereyanı bağla"
                  animate={{ opacity: 1, y: 0 }}
                  className="fixed right-4 top-4 z-[90] flex size-11 items-center justify-center rounded-full border border-surface/18 bg-ink/72 text-surface shadow-premium backdrop-blur-md transition duration-300 ease-premium hover:bg-ink/52 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface sm:right-6 sm:top-6 sm:size-12"
                  initial={{ opacity: 0, y: -10 }}
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelectedIndex(null);
                  }}
                  transition={{ duration: motionDurations.fast, ease: premiumEase }}
                  type="button"
                >
                  <X aria-hidden="true" size={22} strokeWidth={1.8} />
                </motion.button>

                {hasMultipleImages ? (
                  <motion.button
                    aria-label="Əvvəlki şəkil"
                    animate={{ opacity: 1, x: 0 }}
                    className="fixed left-3 top-1/2 z-[90] flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-surface/18 bg-ink/72 text-surface shadow-premium backdrop-blur-md transition duration-300 ease-premium hover:bg-ink/52 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface sm:left-6 sm:size-12 lg:left-8"
                    initial={{ opacity: 0, x: -12 }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedIndex((currentIndex) =>
                        currentIndex === null ? currentIndex : (currentIndex - 1 + images.length) % images.length,
                      );
                    }}
                    transition={{ duration: motionDurations.fast, ease: premiumEase }}
                    type="button"
                  >
                    <ChevronLeft aria-hidden="true" size={23} strokeWidth={1.8} />
                  </motion.button>
                ) : null}

                <motion.div
                  className="relative z-[80] h-[78vh] w-full max-w-6xl overflow-hidden rounded-image bg-foreground"
                  initial={{ scale: 0.96, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.98, opacity: 0 }}
                  onClick={(event) => event.stopPropagation()}
                  transition={{ duration: motionDurations.default, ease: premiumEase }}
                >
                  <Image alt={selectedImage.alt} className="object-contain" fill sizes="100vw" src={selectedImage.src} />
                </motion.div>

                {hasMultipleImages ? (
                  <motion.button
                    aria-label="Növbəti şəkil"
                    animate={{ opacity: 1, x: 0 }}
                    className="fixed right-3 top-1/2 z-[90] flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-surface/18 bg-ink/72 text-surface shadow-premium backdrop-blur-md transition duration-300 ease-premium hover:bg-ink/52 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface sm:right-6 sm:size-12 lg:right-8"
                    initial={{ opacity: 0, x: 12 }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex + 1) % images.length));
                    }}
                    transition={{ duration: motionDurations.fast, ease: premiumEase }}
                    type="button"
                  >
                    <ChevronRight aria-hidden="true" size={23} strokeWidth={1.8} />
                  </motion.button>
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )
        : null}
    </>
  );
}