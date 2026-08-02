"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motionDurations, premiumEase } from "@/lib/motion";

type ProductionVideo = Readonly<{
  id: string;
  src: string;
  title: string;
}>;

type ProductionVideoGridProps = Readonly<{
  videos: ProductionVideo[];
}>;

export function ProductionVideoGrid({ videos }: ProductionVideoGridProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [loadedVideoIds, setLoadedVideoIds] = useState<Set<string>>(new Set());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedVideo = selectedIndex === null ? null : videos[selectedIndex];
  const hasMultipleVideos = videos.length > 1;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const videoId = entry.target.getAttribute("data-video-id");

            if (videoId) {
              setLoadedVideoIds((currentIds) => new Set(currentIds).add(videoId));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { rootMargin: "240px" },
    );

    const cardElements = document.querySelectorAll("[data-production-video-card]");
    cardElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    function showPreviousVideo() {
      setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex - 1 + videos.length) % videos.length));
    }

    function showNextVideo() {
      setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex + 1) % videos.length));
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowLeft" && hasMultipleVideos) {
        showPreviousVideo();
      }

      if (event.key === "ArrowRight" && hasMultipleVideos) {
        showNextVideo();
      }
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasMultipleVideos, selectedIndex, videos.length]);

  function showPreviousVideo() {
    setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex - 1 + videos.length) % videos.length));
  }

  function showNextVideo() {
    setSelectedIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex + 1) % videos.length));
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {videos.map((video, index) => {
          const isLoaded = loadedVideoIds.has(video.id);

          return (
            <motion.button
              aria-label={`${video.title} videosunu aç`}
              className="group overflow-hidden rounded-card border border-border bg-surface text-left shadow-soft transition duration-300 ease-premium hover:scale-[1.02] hover:shadow-premium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              data-production-video-card="true"
              data-video-id={video.id}
              initial={{ opacity: 0, y: 24 }}
              key={video.id}
              onClick={() => setSelectedIndex(index)}
              transition={{ duration: motionDurations.slow, ease: premiumEase, delay: index * 0.06 }}
              type="button"
              viewport={{ once: true, margin: "-80px" }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="relative block aspect-[4/5] overflow-hidden bg-foreground sm:aspect-[16/11]">
                <video
                  aria-label={video.title}
                  autoPlay
                  className="h-full w-full object-cover"
                  loop
                  muted
                  playsInline
                  preload="metadata"
                >
                  {isLoaded ? <source src={video.src} type="video/mp4" /> : null}
                </video>
                <span className="absolute inset-0 bg-ink/8 transition duration-300 group-hover:bg-ink/18" />
              </span>
            </motion.button>
          );
        })}
      </div>

      {isMounted
        ? createPortal(
            <AnimatePresence>
              {selectedVideo ? (
                <motion.div
                  aria-label="İstehsal videosu"
                  aria-modal="true"
                  className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedIndex(null)}
                  onTouchEnd={(event) => {
                    const startX = touchStartX.current;
                    touchStartX.current = null;

                    if (startX === null || !hasMultipleVideos) {
                      return;
                    }

                    const distance = event.changedTouches[0].clientX - startX;

                    if (Math.abs(distance) > 48) {
                      if (distance > 0) {
                        showPreviousVideo();
                      } else {
                        showNextVideo();
                      }
                    }
                  }}
                  onTouchStart={(event) => {
                    touchStartX.current = event.touches[0].clientX;
                  }}
                  role="dialog"
                  transition={{ duration: motionDurations.fast, ease: premiumEase }}
                >
                  <motion.button
                    ref={closeButtonRef}
                    aria-label="Videonu bağla"
                    animate={{ opacity: 1, y: 0 }}
                    className="fixed right-6 top-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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

                  {hasMultipleVideos ? (
                    <motion.button
                      aria-label="Əvvəlki video"
                      animate={{ opacity: 1 }}
                      className="fixed left-6 top-1/2 z-[9999] flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      initial={{ opacity: 0 }}
                      onClick={(event) => {
                        event.stopPropagation();
                        showPreviousVideo();
                      }}
                      transition={{ duration: motionDurations.fast, ease: premiumEase }}
                      type="button"
                    >
                      <ChevronLeft aria-hidden="true" size={34} strokeWidth={1.8} />
                    </motion.button>
                  ) : null}

                  <motion.div
                    className="relative z-[90] h-[82vh] w-full max-w-5xl overflow-hidden rounded-image bg-foreground shadow-premium"
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.98, opacity: 0 }}
                    onClick={(event) => event.stopPropagation()}
                    transition={{ duration: motionDurations.default, ease: premiumEase }}
                  >
                    <video
                      aria-label={selectedVideo.title}
                      autoPlay
                      className="h-full w-full object-contain"
                      controls={false}
                      loop
                      muted
                      playsInline
                      preload="auto"
                      src={selectedVideo.src}
                    />
                  </motion.div>

                  {hasMultipleVideos ? (
                    <motion.button
                      aria-label="Növbəti video"
                      animate={{ opacity: 1 }}
                      className="fixed right-6 top-1/2 z-[9999] flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 text-white shadow-2xl transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                      initial={{ opacity: 0 }}
                      onClick={(event) => {
                        event.stopPropagation();
                        showNextVideo();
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