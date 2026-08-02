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
                  className="fixed top-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl hover:bg-black transition"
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
                    animate={{ opacity: 1 }}
                    className="fixed left-6 top-1/2 z-[9999] flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    initial={{ opacity: 0 }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedIndex((currentIndex) =>
                        currentIndex === null ? currentIndex : (currentIndex - 1 + images.length) % images.length,
                      );
                    }}
                    transition={{ duration: motionDurations.fast, ease: premiumEase }}
                    type="button"
                  >
                    <ChevronLeft aria-hidden="true" size={34} strokeWidth={1.8} />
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
                    animate={{ opacity: 1 }}
                    className="fixed right-6 top-1/2 z-[9999] flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    initial={{ opacity: 0 }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex + 1) % images.length));
                    }}
                    transition={{ duration: motionDurations.fast, ease: premiumEase }}
                    type="button"
                  >
                    <ChevronRight aria-hidden="true" size={34} strokeWidth={1.8} />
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