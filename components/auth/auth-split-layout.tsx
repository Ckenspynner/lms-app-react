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
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <div className="min-h-dvh bg-white lg:grid lg:grid-cols-2">
      <aside
        aria-label="Product highlights"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="hidden min-h-dvh flex-col items-center justify-center bg-[#FEEEF0] px-8 py-14 lg:flex"
      >
        <div className="flex w-full max-w-[560px] flex-col items-center">
          <div className="flex w-full items-center justify-center">
            <Image
              src="/brand/auth/auth-1.svg"
              alt="TvetSchooLms platform illustration"
              width={430}
              height={360}
              priority
              className="h-auto w-full max-w-[430px]"
            />
          </div>

          <div className="mt-8 min-h-[150px] max-w-[558px] text-center">
            {slides.map((slide, index) => (
              <div
                key={index}
                aria-hidden={index !== active}
                className={cn(
                  "transition-opacity duration-500",
                  index === active ? "block opacity-100" : "hidden opacity-0",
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
                className={cn(
                  "h-[10px] rounded-full transition-all",
                  index === active
                    ? "bg-brand-pink w-[50px]"
                    : "w-[10px] bg-[#f0d8dc] hover:bg-[#e7c2c8]",
                )}
              />
            ))}
          </div>
        </div>
      </aside>

      <div className="flex min-h-dvh items-center justify-center px-6 py-12 sm:px-14 lg:px-20">
        <div className="w-full max-w-[560px]">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <Link href="/" aria-label="TvetSchooLms home">
              <Image
                src="/brand/logo.png"
                alt="TvetSchooLms"
                width={150}
                height={37}
                priority
                className="h-auto w-[150px]"
              />
            </Link>
            <Link
              href="/"
              className="text-brand-pink text-[14px] font-medium underline underline-offset-2 hover:text-[#e63f5d]"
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
