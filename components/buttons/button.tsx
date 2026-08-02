import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "text";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
} & ComponentPropsWithoutRef<"button">;

type ButtonLinkProps = {
  children: ReactNode;
  variant?: ButtonVariant;
} & ComponentPropsWithoutRef<"a">;

const variantClassName: Record<ButtonVariant, string> = {
  primary: "bg-foreground text-surface hover:bg-ink",
  secondary: "border border-border bg-transparent text-foreground hover:border-foreground",
  text: "text-foreground underline-offset-8 hover:text-accent hover:underline",
};

const baseButtonClassName =
  "inline-flex min-h-12 items-center justify-center rounded-button px-6 text-sm font-semibold transition duration-300 ease-premium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

function getButtonClassName(variant: ButtonVariant, className?: string) {
  return cn(baseButtonClassName, variantClassName[variant], className);
}

export function Button({ children, className, variant = "primary", type = "button", ...props }: ButtonProps) {
  return (
    <button
      className={getButtonClassName(variant, className)}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({ children, className, variant = "primary", ...props }: ButtonLinkProps) {
  return (
    <a className={getButtonClassName(variant, className)} {...props}>
      {children}
    </a>
  );
}