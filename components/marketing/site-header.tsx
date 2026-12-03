"use client";

import { Menu, Monitor, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { marketingNav } from "@/lib/site";

const darkRoutes = [
  "/tvet-lms-kenya",
  "/cbet-learning-management-system",
  "/online-examination-system",
  "/student-eportfolio-system",
  "/ai-learning-plan-generator",
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isDark = darkRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
  const isTransparent =
    pathname === "/" ||
    pathname === "/quote-request" ||
    pathname === "/about" ||
    pathname === "/contact" ||
    pathname === "/terms" ||
    pathname === "/privacy";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        isDark
          ? scrolled
            ? "border-white/10 bg-[#1a1a2e]"
            : "border-transparent bg-transparent"
          : isTransparent
            ? scrolled
              ? "border-black/5 bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur"
              : "border-transparent bg-transparent"
            : "border-black/5 bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur",
      )}
    >
      <div className="container-page flex h-[54px] items-center justify-between gap-4 lg:h-[84px]">
        <Link href="/" className="shrink-0" aria-label="TvetSchooLms home">
          <Image
            src={isDark ? "/brand/logo-white.png" : "/brand/logo.png"}
            alt="TvetSchooLms"
            width={1000}
            height={249}
            priority
            className="h-10 w-auto"
            sizes="161px"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[30px] lg:flex">
          {marketingNav.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "after:bg-brand-pink relative text-[15px] font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:transition-[width] after:duration-300 hover:after:w-full",
                  isDark
                    ? isActive
                      ? "text-brand-pink"
                      : "text-white/90 hover:text-white"
                    : isActive
                      ? "text-brand-pink"
                      : "hover:text-brand-pink text-[#5d5d5d]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <a
            href="https://demo.tvetschoolms.co.ke/"
            target="_blank"
            rel="noreferrer"
            className={cn(
              "inline-flex h-[42px] items-center justify-center gap-2 rounded-full px-6 text-[14px] font-semibold transition-all duration-300 active:scale-[0.98]",
              isDark
                ? "hover:text-brand-purple border border-white/40 text-white hover:bg-white"
                : "btn-outline-pink",
            )}
          >
            <Monitor className="h-4 w-4" />
            LMS Demo
            {isDark ? null : (
              <span className="bg-brand-pink ml-1 inline-block h-2 w-2 rounded-full shadow-[0_0_0_0_rgba(255,70,103,0.7)]" />
            )}
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="marketing-mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-200 active:scale-95 lg:hidden",
            isDark ? "border-white/30 text-white" : "text-brand-purple border-[#e7e7e7]",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="marketing-mobile-nav"
          className="menu-in border-t border-[#f0f0f0] bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex flex-col py-3">
            {marketingNav.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="hover:text-brand-pink rounded-xl px-3 py-3 text-[15px] font-medium text-[#5d5d5d] hover:bg-[#f8f9fa]"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://demo.tvetschoolms.co.ke/"
              target="_blank"
              rel="noreferrer"
              className="btn-outline-pink mt-3 h-[42px] px-6 text-[14px]"
            >
              <Monitor className="h-4 w-4" /> LMS Demo
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
