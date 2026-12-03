"use client";

import { Lottie } from "lottie-react";

import animationData from "@/public/vendor/lottie/writing-paper-loader.json";

export function GenerationLoader({
  progress,
  title,
  status,
  note,
}: {
  progress: number;
  title: string;
  status: string;
  note?: string;
}) {
  return (
    <div className="mt-6 flex flex-col items-center justify-center rounded-[16px] border border-black/5 bg-white px-8 py-12 text-center shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
      <div className="flex h-[140px] w-[140px] items-center justify-center">
        <Lottie src={animationData} loop autoplay className="h-[140px] w-[140px]" />
      </div>
      <h5 className="text-brand-purple mt-5 text-[18px] font-semibold">{title}</h5>
      <div className="mt-3 h-[10px] w-[300px] overflow-hidden rounded-full bg-black/5">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#FF4667,#FF7A59)] transition-[width] duration-700 ease-out"
          style={{ width: `${Math.min(100, Math.max(4, progress))}%` }}
        />
      </div>
      <p className="mt-2 text-[13px] font-medium text-[#6b7280]">{status}</p>
      <p className="mt-1 text-[13px] text-[#6b7280]">
        {note ?? "This may take a minute depending on the complexity."}
      </p>
    </div>
  );
}
