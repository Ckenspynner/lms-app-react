"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

const decorations = [
  { src: "/brand/error/img-01.svg", className: "left-[-15px] top-[70px]" },
  { src: "/brand/error/img-02.svg", className: "right-[-12px] top-[25px]" },
  { src: "/brand/error/img-03.svg", className: "left-[-60px] top-[410px]" },
  { src: "/brand/error/img-04.svg", className: "right-[-75px] top-[260px]" },
  { src: "/brand/error/img-05.svg", className: "bottom-[20px] left-[-180px]" },
  { src: "/brand/error/img-06.svg", className: "bottom-[115px] right-[-150px]" },
];

export function ErrorScreen({
  code,
  title,
  description,
  illustration,
  actionLabel,
  action = "back",
}: {
  code: "404" | "500";
  title: React.ReactNode;
  description: string;
  illustration: string;
  actionLabel: string;
  action?: "back" | "reload";
}) {
  const router = useRouter();

  return (
    <div className="flex min-h-dvh items-center bg-[linear-gradient(90deg,#FEE0DE_0%,#E4F5FD_51.39%,#DDEDFF_100%)] text-[#1f1f1f]">
      <div className="flex w-full flex-wrap justify-center px-4 py-12">
        <div className="relative z-10 mx-auto w-full max-w-[570px] py-5 text-center">
          {decorations.map((decoration) => (
            <Image
              key={decoration.src}
              src={decoration.src}
              alt=""
              width={120}
              height={120}
              aria-hidden
              className={`pointer-events-none absolute hidden select-none sm:block ${decoration.className}`}
            />
          ))}

          <div className="relative z-10 mb-[50px]">
            <Link href="/" aria-label="TvetSchooLms home">
              <Image
                src="/brand/logo.png"
                alt="TvetSchooLms"
                width={1000}
                height={249}
                className="mx-auto h-auto w-[150px]"
                sizes="150px"
                priority
              />
            </Link>
          </div>

          <Image
            src={illustration}
            alt={`${code} error illustration`}
            width={570}
            height={420}
            priority
            className="relative z-10 mx-auto h-auto w-full max-w-[440px]"
          />

          <h1 className="text-brand-ink relative z-10 mt-5 text-[28px] font-bold">
            {title} <span className="text-brand-pink ml-1">{code}</span>
          </h1>
          <p className="relative z-10 mt-2 mb-[30px] text-[16px] font-normal text-[#495057]">
            {description}
          </p>

          <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="bg-brand-pink inline-flex h-[42px] items-center justify-center gap-2 rounded-md px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#e63f5d]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <button
              type="button"
              onClick={() =>
                action === "reload" ? window.location.reload() : router.back()
              }
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-md border border-[#6c757d] px-5 text-[15px] font-medium text-[#495057] transition-colors hover:bg-[#6c757d] hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              {actionLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
