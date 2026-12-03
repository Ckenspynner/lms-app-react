"use client";

import { LogIn, Menu, Sparkles, UserPlus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export type ProductNavItem = {
  label: string;
  href: string;
  active?: boolean;
  external?: boolean;
};

export type ProductAction = {
  label: string;
  href: string;
  variant?: "outline" | "outline-pink" | "primary" | "purple" | "ghost";
  external?: boolean;
  icon?: "login" | "user" | "sparkles";
};

export function ProductHeader({
  nav,
  actions,
  transparent = false,
  className,
}: {
  nav: ProductNavItem[];
  actions: ProductAction[];
  transparent?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
        transparent
          ? scrolled
            ? "border-black/5 bg-white/95 shadow-[0_2px_10px_rgba(0,0,0,0.06)] backdrop-blur"
            : "border-transparent bg-transparent"
          : "border-[rgba(57,44,125,0.1)] bg-white/95 backdrop-blur",
        className,
      )}
    >
      <div className="container-page flex h-[54px] items-center justify-between gap-4 lg:h-[84px]">
        <Link href="/" className="shrink-0" aria-label="TvetSchooLms home">
          <Image
            src="/brand/logo.png"
            alt="TvetSchooLms"
            width={1000}
            height={249}
            priority
            className="h-10 w-auto"
            sizes="161px"
          />
        </Link>

        <nav aria-label="Product" className="hidden items-center gap-[30px] lg:flex">
          {nav.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "text-[15px] font-medium transition-colors",
                  item.active
                    ? "text-brand-pink"
                    : "hover:text-brand-pink text-[#5d5d5d]",
                )}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "text-[15px] font-medium transition-colors",
                  item.active
                    ? "text-brand-pink"
                    : "hover:text-brand-pink text-[#5d5d5d]",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {actions.map((action) => (
            <ProductHeaderAction key={action.label} action={action} />
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="product-mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="text-brand-purple inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e7e7] transition-transform active:scale-95 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div
          id="product-mobile-nav"
          className="menu-in border-t border-[#f0f0f0] bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-3 py-3 text-[15px] font-medium hover:bg-[#f8f9fa]",
                  item.active
                    ? "text-brand-pink"
                    : "hover:text-brand-pink text-[#5d5d5d]",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              {actions.map((action) => (
                <ProductHeaderAction
                  key={action.label}
                  action={action}
                  fullWidth
                  onClick={() => setOpen(false)}
                />
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function ProductHeaderAction({
  action,
  fullWidth = false,
  onClick,
}: {
  action: ProductAction;
  fullWidth?: boolean;
  onClick?: () => void;
}) {
  const classes = cn(
    "inline-flex h-[42px] items-center justify-center gap-2 rounded-full text-[14px] font-semibold transition-all duration-300 active:scale-[0.98]",
    fullWidth ? "w-full" : "px-6",
    action.variant === "primary"
      ? "bg-brand-pink hover:bg-brand-pink-dark text-white"
      : action.variant === "purple"
        ? "bg-brand-purple hover:bg-[#2f2469] text-white"
        : action.variant === "outline-pink"
          ? "border border-brand-pink/40 text-brand-pink hover:bg-brand-pink hover:text-white"
          : action.variant === "ghost"
            ? "text-brand-pink hover:bg-brand-pink/5"
            : "border border-brand-purple/40 text-brand-purple hover:bg-brand-purple hover:text-white",
  );

  if (action.external) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        onClick={onClick}
      >
        {action.icon === "login" ? <LogIn className="h-4 w-4" /> : null}
        {action.icon === "user" ? <UserPlus className="h-4 w-4" /> : null}
        {action.icon === "sparkles" ? <Sparkles className="h-4 w-4" /> : null}
        {action.label}
      </a>
    );
  }

  return (
    <Link href={action.href} className={classes} onClick={onClick}>
      {action.icon === "login" ? <LogIn className="h-4 w-4" /> : null}
      {action.icon === "user" ? <UserPlus className="h-4 w-4" /> : null}
      {action.icon === "sparkles" ? <Sparkles className="h-4 w-4" /> : null}
      {action.label}
    </Link>
  );
}
