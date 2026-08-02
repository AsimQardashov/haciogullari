"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      aria-label="Səhifənin əvvəlinə qayıt"
      className="flex size-11 items-center justify-center rounded-button border border-border text-foreground transition duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      type="button"
    >
      <ArrowUp aria-hidden="true" size={19} strokeWidth={1.6} />
    </button>
  );
}