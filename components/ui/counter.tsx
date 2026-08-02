"use client";

import { useEffect, useRef, useState } from "react";
import { motionDurations } from "@/lib/motion";

type CounterProps = Readonly<{
  value: number;
  suffix?: string;
}>;

export function Counter({ value, suffix = "" }: CounterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element || hasAnimated) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        setHasAnimated(true);
        const startedAt = performance.now();
        const duration = motionDurations.slow * 1000;

        function animateCounter(timestamp: number) {
          const progress = Math.min((timestamp - startedAt) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(value * easedProgress));

          if (progress < 1) {
            requestAnimationFrame(animateCounter);
          }
        }

        requestAnimationFrame(animateCounter);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasAnimated, value]);

  return (
    <span ref={elementRef}>
      {displayValue.toLocaleString("az-AZ")}
      {suffix}
    </span>
  );
}