"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Globe2,
  Mail,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { cn } from "@/lib/utils";
import { signupSchema, type SignupValues } from "@/lib/validation/public-forms";

type ApiResponse = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

const inputClass =
  "h-10 w-full rounded-md border border-[#dee2e6] bg-white px-4 text-[14px] text-brand-ink outline-none transition placeholder:text-[#adb5bd] focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/10";

const inputLarge =
  "h-[47px] w-full rounded-lg border border-[#dee2e6] bg-white px-4 text-[16px] text-brand-ink outline-none transition placeholder:text-[#adb5bd] focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/10";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-[13px] text-[#dc3545]">{message}</p>;
}

function Required() {
  return <span className="ml-1 text-[#dc3545]">*</span>;
}

export function SignupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    mode: "onTouched",
    defaultValues: {
      organization_name: "",
      subdomain: "",
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      password_confirm: "",
      agree_terms: false,
    },
  });

  const subdomain = useWatch({ control, name: "subdomain" }) || "your-school";

  async function onSubmit(values: SignupValues) {
    setServerError(null);

    try {
      const response = await fetch("/api/public/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json()) as ApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (messages?.[0]) {
              setError(field as keyof SignupValues, {
                type: "server",
                message: messages[0],
              });
            }
          }
        }
        setServerError(
          data.message ?? "We could not create your platform. Please try again.",
        );
        return;
      }

      const params = new URLSearchParams({
        org: values.organization_name,
        email: values.email,
        subdomain: values.subdomain,
      });
      router.push(`/signup/success?${params.toString()}`);
    } catch {
      setServerError("Network error. Check your connection and try again.");
    }
  }

  return (
    <div className="mt-0">
      <span className="bg-brand-pink/10 text-brand-pink mb-2.5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[14px] font-semibold">
        <Zap className="h-4 w-4" /> 14-Day Free Trial
      </span>

      <h1 className="text-brand-ink mb-10 text-[32px] leading-[41.6px] font-bold">
        Create Your Platform
      </h1>
      <p className="mb-6 text-[15px] leading-[22.5px] font-semibold text-[#677788]">
        Fill in the details to get started
      </p>

      {serverError ? (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg border border-[#f5c2c7] bg-[#f8d7da] px-4 py-3 text-[14px] text-[#842029]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{serverError}</p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-0 pb-4">
        <div className="mb-4">
          <label
            htmlFor="organization_name"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            Platform Name <Required />
          </label>
          <div className="relative">
            <input
              id="organization_name"
              autoFocus
              placeholder="Your School or Company Name"
              aria-invalid={Boolean(errors.organization_name)}
              className={cn(
                inputLarge,
                "pr-11",
                errors.organization_name && "border-[#dc3545]",
              )}
              {...register("organization_name")}
            />
            <Building2 className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#adb5bd]" />
          </div>
          <FieldError message={errors.organization_name?.message} />
        </div>

        <div className="mb-4">
          <label
            htmlFor="subdomain"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            Subdomain <Required />
          </label>
          <div className="relative">
            <input
              id="subdomain"
              placeholder="your-school"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={Boolean(errors.subdomain)}
              className={cn(inputLarge, "pr-11", errors.subdomain && "border-[#dc3545]")}
              {...register("subdomain")}
            />
            <Globe2 className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#adb5bd]" />
          </div>
          <FieldError message={errors.subdomain?.message} />
          <p className="mt-2 rounded-lg bg-[#f8f9fa] px-3 py-2.5 text-[13px] text-[#6b7280]">
            Your URL: <span className="text-brand-ink font-semibold">{subdomain}</span>
            .tvetschoolms.co.ke
          </p>
        </div>

        <div className="my-5 flex items-center">
          <span className="h-px flex-1 bg-[#e5e7eb]" />
          <span className="px-4 text-[13px] font-semibold text-[#6b7280]">
            Admin Account
          </span>
          <span className="h-px flex-1 bg-[#e5e7eb]" />
        </div>

        <div className="grid gap-x-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="first_name"
              className="text-brand-ink mb-[5px] block text-[14px] font-medium"
            >
              First Name <Required />
            </label>
            <input
              id="first_name"
              placeholder="First Name"
              aria-invalid={Boolean(errors.first_name)}
              className={cn(inputClass, errors.first_name && "border-[#dc3545]")}
              {...register("first_name")}
            />
            <FieldError message={errors.first_name?.message} />
          </div>
          <div>
            <label
              htmlFor="last_name"
              className="text-brand-ink mb-[5px] block text-[14px] font-medium"
            >
              Last Name <Required />
            </label>
            <input
              id="last_name"
              placeholder="Last Name"
              aria-invalid={Boolean(errors.last_name)}
              className={cn(inputClass, errors.last_name && "border-[#dc3545]")}
              {...register("last_name")}
            />
            <FieldError message={errors.last_name?.message} />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="email"
            className="text-brand-ink mb-[5px] block text-[14px] font-medium"
          >
            Admin Email <Required />
          </label>
          <div className="relative">
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="admin@yourschool.edu"
              aria-invalid={Boolean(errors.email)}
              className={cn(inputClass, "pr-11", errors.email && "border-[#dc3545]")}
              {...register("email")}
            />
            <Mail className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#adb5bd]" />
          </div>
          <FieldError message={errors.email?.message} />
        </div>

        <div className="mt-4 grid gap-x-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="password"
              className="text-brand-ink mb-[5px] block text-[14px] font-medium"
            >
              Password <Required />
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                aria-invalid={Boolean(errors.password)}
                className={cn(inputClass, "pr-11", errors.password && "border-[#dc3545]")}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="hover:text-brand-purple absolute top-1/2 right-3 -translate-y-1/2 text-[#adb5bd]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <p className="mt-1.5 text-[13px] text-[#6b7280]">Minimum 8 characters</p>
            <FieldError message={errors.password?.message} />
          </div>
          <div>
            <label
              htmlFor="password_confirm"
              className="text-brand-ink mb-[5px] block text-[14px] font-medium"
            >
              Confirm Password <Required />
            </label>
            <div className="relative">
              <input
                id="password_confirm"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                aria-invalid={Boolean(errors.password_confirm)}
                className={cn(
                  inputClass,
                  "pr-11",
                  errors.password_confirm && "border-[#dc3545]",
                )}
                {...register("password_confirm")}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((value) => !value)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
                className="hover:text-brand-purple absolute top-1/2 right-3 -translate-y-1/2 text-[#adb5bd]"
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            <FieldError message={errors.password_confirm?.message} />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="agree_terms"
            className="flex cursor-pointer items-start gap-2.5"
          >
            <input
              id="agree_terms"
              type="checkbox"
              aria-invalid={Boolean(errors.agree_terms)}
              className="accent-brand-purple mt-0.5 h-5 w-5 rounded border-[#adb5bd]"
              {...register("agree_terms")}
            />
            <span className="text-[15px] leading-[1.5] text-[#4f4f4f]">
              I agree to the{" "}
              <Link
                href="/terms"
                target="_blank"
                className="text-brand-pink font-semibold underline-offset-2 hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="text-brand-pink font-semibold underline-offset-2 hover:underline"
              >
                Privacy Policy
              </Link>
            </span>
          </label>
          <FieldError message={errors.agree_terms?.message} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-[35px] flex h-[46px] w-full items-center justify-center gap-2 rounded-[24px] bg-[#342777] text-[15px] font-medium text-white transition hover:bg-[#2f2469] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Creating platform…" : "Create Platform"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
