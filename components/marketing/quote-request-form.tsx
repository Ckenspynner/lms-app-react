"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Building2, Send, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { cn } from "@/lib/utils";
import {
  quoteRequestSchema,
  type QuoteRequestValues,
} from "@/lib/validation/public-forms";

const limits = [
  { value: "50", label: "Up to 50" },
  { value: "100", label: "Up to 100" },
  { value: "250", label: "Up to 250" },
  { value: "500", label: "Up to 500" },
  { value: "1000", label: "Up to 1,000" },
  { value: "unlimited", label: "Unlimited" },
  { value: "other", label: "Other (specify in message)" },
] as const;

const fieldClass =
  "h-10 w-full rounded-md border border-[#dee2e6] bg-white px-4 text-[14px] text-brand-ink outline-none transition placeholder:text-[#adb5bd] focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/10";

function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex items-center">
      <span className="h-px flex-1 bg-[#e5e7eb]" />
      <span className="px-4 text-[13px] font-semibold text-[#6b7280]">{children}</span>
      <span className="h-px flex-1 bg-[#e5e7eb]" />
    </div>
  );
}

function Required() {
  return <span className="ml-1 text-[#dc3545]">*</span>;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-[12px] text-[#dc3545]">{message}</p>;
}

type ApiResponse = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function QuoteRequestForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuoteRequestValues>({
    resolver: zodResolver(quoteRequestSchema),
    mode: "onTouched",
    defaultValues: {
      institution_name: "",
      contact_name: "",
      email: "",
      phone: "",
      students_needed: "50",
      instructors_needed: "50",
      courses_needed: "50",
      message: "",
    },
  });

  async function onSubmit(values: QuoteRequestValues) {
    setServerError(null);

    try {
      const response = await fetch("/api/public/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (messages?.[0]) {
              setError(field as keyof QuoteRequestValues, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setServerError(data.message ?? "We could not send your request. Try again.");
        return;
      }

      const params = new URLSearchParams({
        institution: values.institution_name,
        email: values.email,
      });
      router.push(`/quote-request/success?${params.toString()}`);
    } catch {
      setServerError("Network error. Check your connection and try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="mt-0"
      data-aos="fade-up"
      style={{ transitionDelay: "100ms" }}
    >
      {serverError ? (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2 rounded-md border border-[#f5c2c7] bg-[#f8d7da] px-4 py-3 text-[14px] text-[#842029]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{serverError}</p>
        </div>
      ) : null}

      <h2 className="text-brand-purple mb-4 flex items-center gap-2 text-[16px] leading-[20.8px] font-semibold">
        <Building2 className="h-[18px] w-[18px]" />
        Institution Information
      </h2>

      <div className="mb-3">
        <label
          htmlFor="institution_name"
          className="text-brand-ink mb-[5px] block text-[14px] font-medium"
        >
          Institution Name <Required />
        </label>
        <input
          id="institution_name"
          placeholder="Your Institution Name"
          aria-invalid={Boolean(errors.institution_name)}
          className={cn(fieldClass, errors.institution_name && "border-[#dc3545]")}
          {...register("institution_name")}
        />
        <FieldError message={errors.institution_name?.message} />
      </div>

      <Divider>Contact Information</Divider>

      <div className="grid gap-x-6 sm:grid-cols-2">
        <div className="mb-3">
          <label
            htmlFor="contact_name"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            Contact Person <Required />
          </label>
          <input
            id="contact_name"
            placeholder="Your Full Name"
            aria-invalid={Boolean(errors.contact_name)}
            className={cn(fieldClass, errors.contact_name && "border-[#dc3545]")}
            {...register("contact_name")}
          />
          <FieldError message={errors.contact_name?.message} />
        </div>
        <div className="mb-3">
          <label
            htmlFor="email"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            Email Address <Required />
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="example@gmail.com"
            aria-invalid={Boolean(errors.email)}
            className={cn(fieldClass, errors.email && "border-[#dc3545]")}
            {...register("email")}
          />
          <FieldError message={errors.email?.message} />
        </div>
      </div>

      <div className="mb-3">
        <label
          htmlFor="phone"
          className="text-brand-ink mb-[5px] block text-[14px] font-medium"
        >
          Phone Number <Required />
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+254 712 345 678"
          aria-invalid={Boolean(errors.phone)}
          className={cn(fieldClass, errors.phone && "border-[#dc3545]")}
          {...register("phone")}
        />
        <FieldError message={errors.phone?.message} />
      </div>

      <Divider>Resource Requirements</Divider>

      <div className="grid gap-x-6 sm:grid-cols-3">
        <div className="mb-3">
          <label
            htmlFor="students_needed"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            How many students do you need?
          </label>
          <select
            id="students_needed"
            className={cn(fieldClass, "h-[42px] px-3 text-[#6d6d6d]")}
            {...register("students_needed")}
          >
            {limits.map((limit) => (
              <option key={limit.value} value={limit.value}>
                {limit.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label
            htmlFor="instructors_needed"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            How many instructors do you need?
          </label>
          <select
            id="instructors_needed"
            className={cn(fieldClass, "h-[42px] px-3 text-[#6d6d6d]")}
            {...register("instructors_needed")}
          >
            {limits.map((limit) => (
              <option key={limit.value} value={limit.value}>
                {limit.label}
              </option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <label
            htmlFor="courses_needed"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            How many courses do you need?
          </label>
          <select
            id="courses_needed"
            className={cn(fieldClass, "h-[42px] px-3 text-[#6d6d6d]")}
            {...register("courses_needed")}
          >
            {limits.map((limit) => (
              <option key={limit.value} value={limit.value}>
                {limit.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <label
          htmlFor="message"
          className="text-brand-ink mb-[5px] block text-[14px] font-medium"
        >
          Additional Information (Optional)
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your specific needs, timeline, or any questions..."
          aria-invalid={Boolean(errors.message)}
          className={cn(
            "text-brand-ink focus:border-brand-pink focus:ring-brand-pink/10 h-[102px] w-full rounded-md border border-[#dee2e6] bg-white px-4 py-2 text-[14px] transition outline-none placeholder:text-[#adb5bd] focus:ring-2",
            errors.message && "border-[#dc3545]",
          )}
          {...register("message")}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-[46px] w-full items-center justify-center gap-2 rounded-[24px] bg-[#342777] text-[15px] font-medium text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending…" : "Request Quote"}
      </button>

      <div className="mt-6 border-t border-[#dee2e6] pt-4 text-center">
        <p className="flex items-center justify-center gap-1.5 text-[13px] text-[#6b7280]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Your information is secure. We&apos;ll respond within 24 hours.
        </p>
      </div>
    </form>
  );
}
