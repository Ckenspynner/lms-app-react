"use client";

import { Bell, ChevronDown, LogOut, PlusCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function PlannerHeader({
  name,
  initials,
  email,
}: {
  name: string;
  initials: string;
  email?: string;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
      <div className="container-page flex h-[84px] items-center justify-between gap-4">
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

        <nav aria-label="Planner" className="hidden items-center gap-[30px] lg:flex">
          <Link
            href="/planner/myplans"
            className="text-brand-pink text-[15px] font-medium"
          >
            My Plans
          </Link>
          <Link
            href="/try-planner"
            className="hover:text-brand-pink text-[15px] font-medium text-[#5d5d5d]"
          >
            Plan Generator
          </Link>
          <Link
            href="/marketplace"
            className="hover:text-brand-pink text-[15px] font-medium text-[#5d5d5d]"
          >
            Marketplace
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-[#4f4f4f] hover:bg-[#f8f9fa] sm:flex"
          >
            <Bell className="h-[18px] w-[18px]" />
          </button>

          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1">
              <span className="bg-brand-pink flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold text-white">
                {initials || "PL"}
              </span>
              <ChevronDown className="hidden h-3 w-3 text-[#6b7280] sm:block" />
            </summary>

            <div className="absolute right-0 mt-3 w-[260px] overflow-hidden rounded-lg border border-[#e9ecef] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)]">
              <div className="flex items-center gap-3 border-b border-[#e9ecef] px-4 py-3">
                <span className="bg-brand-pink flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-semibold text-white">
                  {initials || "PL"}
                </span>
                <div className="min-w-0">
                  <p className="text-brand-ink truncate text-[14px] font-semibold">
                    {name}
                  </p>
                  {email ? (
                    <p className="truncate text-[12px] text-[#6b7280]">{email}</p>
                  ) : null}
                </div>
              </div>
              <div className="p-2">
                <Link
                  href="/planner/myplans"
                  className="text-brand-pink block rounded px-3 py-2 text-[14px] font-medium"
                >
                  My Plans
                </Link>
                <Link
                  href="/try-planner"
                  className="flex items-center gap-2 rounded px-3 py-2 text-[14px] text-[#4f4f4f] hover:bg-[#f8f9fa]"
                >
                  <PlusCircle className="h-4 w-4" /> Create New Plan
                </Link>
              </div>
              <div className="border-t border-[#e9ecef] p-2">
                <a
                  href="https://tvetschoolms.co.ke/try-planner/logout/"
                  className="flex items-center justify-center gap-2 rounded border border-[#ff4667] px-3 py-2 text-[14px] font-medium text-[#ff4667] hover:bg-[#ff4667] hover:text-white"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
