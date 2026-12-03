"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export type AuthSlide = {
  title: ReactNode;
  description: string;
};

export function AuthSplitLayout({
  slides,
  children,
}: {
  slides: AuthSlide[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="min-h-dvh bg-white lg:grid lg:grid-cols-2">
      <aside
        aria-label="Product highlights"
        className="hidden min-h-dvh flex-col items-center justify-center bg-[#FEEEF0] px-8 py-14 lg:flex"
      >
        <div className="auth-enter flex w-full max-w-[560px] flex-col items-center">
          <div className="flex w-full items-center justify-center">
            <Image
              src="/brand/auth/auth-1.svg"
              alt="TvetSchooLms platform illustration"
              width={626}
              height={552}
              priority
              className="h-auto w-full max-w-[430px]"
              sizes="430px"
            />
          </div>

          <div className="mt-8 grid min-h-[150px] max-w-[558px] text-center">
            {slides.map((slide, index) => (
              <div
                key={index}
                aria-hidden={index !== active}
                className={cn(
                  "col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out",
                  index === active
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0",
                )}
              >
                <h2 className="text-brand-ink text-[28px] leading-[1.25] font-bold">
                  {slide.title}
                </h2>
                <p className="mx-auto mt-3 max-w-[470px] text-[14px] leading-[1.7] text-[#6b7280]">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-5 flex items-center gap-2"
            role="tablist"
            aria-label="Slides"
          >
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === active}
                aria-label={`Show slide ${index + 1}`}
                onClick={() => setActive(index)}
                className="group flex h-8 items-center justify-center px-1"
              >
                <span
                  className={cn(
                    "block h-[10px] rounded-full transition-all duration-300",
                    index === active
                      ? "bg-brand-pink w-[50px]"
                      : "w-[10px] bg-[#f0d8dc] group-hover:bg-[#e7c2c8]",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="flex min-h-dvh items-start justify-center px-6 py-12 sm:px-14 lg:px-[100px] lg:pt-11">
        <div className="auth-enter auth-enter-delay w-full max-w-[520px]">
          <div className="mb-6 flex flex-col items-center justify-between gap-3 pt-12 sm:flex-row">
            <Link href="/" aria-label="TvetSchooLms home">
              <Image
                src="/brand/logo.png"
                alt="TvetSchooLms"
                width={1000}
                height={249}
                priority
                className="h-[50px] w-auto"
                sizes="201px"
              />
            </Link>
            <Link
              href="/"
              className="text-brand-pink text-[14px] font-normal underline underline-offset-2 hover:text-[#e63f5d]"
            >
              Back to Home
            </Link>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
