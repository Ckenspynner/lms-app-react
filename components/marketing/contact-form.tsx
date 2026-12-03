"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { cn } from "@/lib/utils";
import { contactSchema, type ContactValues } from "@/lib/validation/public-forms";

const inputClass =
  "h-12 w-full rounded-xl border border-[#e7e7e7] bg-white px-4 text-[15px] text-brand-ink outline-none transition placeholder:text-[#adb5bd] focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/10";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[13px] text-[#dc3545]">{message}</p>;
}

type ApiResponse = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: ContactValues) {
    setServerError(null);

    try {
      const response = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (messages?.[0]) {
              setError(field as keyof ContactValues, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setServerError(data.message ?? "We could not send your message. Try again.");
        return;
      }

      setSent(true);
      reset();
    } catch {
      setServerError("Network error. Check your connection and try again.");
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="mt-6 rounded-xl border border-[#a3cfbb] bg-[#d1e7dd] px-5 py-6 text-center text-[#0f5132]"
      >
        <CheckCircle2 className="mx-auto h-8 w-8" />
        <h3 className="mt-3 text-[18px] font-bold">Message sent</h3>
        <p className="mt-1 text-[15px]">
          Thank you for getting in touch. Our team will respond as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-4 text-[14px] font-semibold underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-[#f5c2c7] bg-[#f8d7da] px-4 py-3 text-[14px] text-[#842029]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{serverError}</p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-[14px] font-bold">
            Name
          </label>
          <input
            id="contact-name"
            autoComplete="name"
            placeholder="Your Name"
            aria-invalid={Boolean(errors.name)}
            className={cn("mt-1.5", inputClass, errors.name && "border-[#dc3545]")}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="contact-email" className="text-[14px] font-bold">
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className={cn("mt-1.5", inputClass, errors.email && "border-[#dc3545]")}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="text-[14px] font-bold">
          Subject
        </label>
        <input
          id="contact-subject"
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.subject)}
          className={cn("mt-1.5", inputClass, errors.subject && "border-[#dc3545]")}
          {...register("subject")}
        />
        <FieldError message={errors.subject?.message} />
      </div>

      <div>
        <label htmlFor="contact-message" className="text-[14px] font-bold">
          Message
        </label>
        <textarea
          id="contact-message"
          placeholder="Tell us what you need help with..."
          aria-invalid={Boolean(errors.message)}
          className={cn(
            "text-brand-ink focus:border-brand-pink focus:ring-brand-pink/10 mt-1.5 min-h-[140px] w-full rounded-xl border border-[#e7e7e7] bg-white px-4 py-3 text-[15px] transition outline-none placeholder:text-[#adb5bd] focus:ring-2",
            errors.message && "border-[#dc3545]",
          )}
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-purple h-[48px] w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
