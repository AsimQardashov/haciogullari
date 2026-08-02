"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, X } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/buttons";
import { Container, Section, SectionTitle } from "@/components/ui";
import { contactFormContent } from "@/lib/home";
import { motionDurations, premiumEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialFormState: FormState = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

function validateForm(formState: FormState) {
  const errors: FormErrors = {};

  if (!formState.name.trim()) {
    errors.name = "Adınızı daxil edin.";
  }

  if (!formState.phone.trim()) {
    errors.phone = "Telefon nömrəsini daxil edin.";
  }

  if (!formState.message.trim()) {
    errors.message = "Mesajınızı daxil edin.";
  }

  return errors;
}

export function ContactFormSection() {
  const [formState, setFormState] = useState(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isToastVisible, setIsToastVisible] = useState(false);

  function updateField(field: keyof FormState, value: string) {
    setFormState((currentState) => ({ ...currentState, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(formState);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setFormState(initialFormState);
    setErrors({});
    setIsToastVisible(true);
    window.setTimeout(() => setIsToastVisible(false), 4200);
  }

  return (
    <Section id="write-us" tone="muted">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:gap-16">
          <SectionTitle {...contactFormContent} />

          <form className="rounded-card border border-border bg-surface p-6 shadow-soft sm:p-8" noValidate onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                error={errors.name}
                label="Ad"
                name="name"
                onChange={(value) => updateField("name", value)}
                required
                value={formState.name}
              />
              <Field
                error={errors.phone}
                label="Telefon"
                name="phone"
                onChange={(value) => updateField("phone", value)}
                required
                value={formState.phone}
              />
              <Field
                label="Email"
                name="email"
                onChange={(value) => updateField("email", value)}
                type="email"
                value={formState.email}
              />
            </div>

            <div className="mt-5">
              <label className="text-sm font-semibold text-foreground" htmlFor="message">
                Mesaj <span className="text-accent">*</span>
              </label>
              <textarea
                aria-invalid={Boolean(errors.message)}
                className={cn(
                  "mt-3 min-h-44 w-full resize-y rounded-card border bg-background px-5 py-4 text-base leading-7 text-foreground outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/10",
                  errors.message ? "border-accent" : "border-border",
                )}
                id="message"
                name="message"
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Layihəniz, ölçülər və istədiyiniz üslub haqqında yazın."
                value={formState.message}
              />
              {errors.message ? <p className="mt-2 text-sm font-semibold text-accent">{errors.message}</p> : null}
            </div>

            <div className="mt-8 flex justify-end">
              <Button type="submit">Göndər</Button>
            </div>
          </form>
        </div>
      </Container>

      <AnimatePresence>
        {isToastVisible ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-5 right-5 z-[80] max-w-sm rounded-card border border-border bg-surface p-5 shadow-premium"
            exit={{ opacity: 0, y: 16 }}
            initial={{ opacity: 0, y: 16 }}
            role="status"
            transition={{ duration: motionDurations.default, ease: premiumEase }}
          >
            <div className="flex gap-4">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-success" size={22} strokeWidth={1.6} />
              <div>
                <p className="font-extrabold text-foreground">{contactFormContent.successTitle}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{contactFormContent.successDescription}</p>
              </div>
              <button
                aria-label="Bildirişi bağla"
                className="ml-2 text-muted transition hover:text-foreground"
                onClick={() => setIsToastVisible(false)}
                type="button"
              >
                <X aria-hidden="true" size={18} strokeWidth={1.6} />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Section>
  );
}

type FieldProps = {
  error?: string;
  label: string;
  name: keyof FormState;
  onChange: (value: string) => void;
  required?: boolean;
  type?: "email" | "text";
  value: string;
};

function Field({ error, label, name, onChange, required = false, type = "text", value }: FieldProps) {
  return (
    <div>
      <label className="text-sm font-semibold text-foreground" htmlFor={name}>
        {label} {required ? <span className="text-accent">*</span> : <span className="text-muted">(optional)</span>}
      </label>
      <input
        aria-invalid={Boolean(error)}
        className={cn(
          "mt-3 h-14 w-full rounded-button border bg-background px-5 text-base text-foreground outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/10",
          error ? "border-accent" : "border-border",
        )}
        id={name}
        name={name}
        onChange={(event) => onChange(event.target.value)}
        type={type}
        value={value}
      />
      {error ? <p className="mt-2 text-sm font-semibold text-accent">{error}</p> : null}
    </div>
  );
}