"use client";

import { useEffect, useState } from "react";

const items = [
  "Learning Plans",
  "Session Plans",
  "Record of Work",
  "Unit Content",
  "Assessment Tools",
  "PC Weighting",
];

export function TypedMarketplaceHeading() {
  const [text, setText] = useState(items[0]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let item = 0;
    let index = items[0].length;
    let deleting = true;
    let timer: number;

    function tick() {
      const current = items[item];
      if (deleting) {
        index -= 1;
        setText(current.slice(0, Math.max(0, index)));
        if (index <= 0) {
          deleting = false;
          item = (item + 1) % items.length;
          timer = window.setTimeout(tick, 250);
          return;
        }
        timer = window.setTimeout(tick, 28);
      } else {
        index += 1;
        setText(items[item].slice(0, index));
        if (index >= items[item].length) {
          deleting = true;
          timer = window.setTimeout(tick, 2200);
          return;
        }
        timer = window.setTimeout(tick, 55);
      }
    }

    timer = window.setTimeout(tick, 2200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <h2 className="text-brand-ink text-center text-[32px] leading-[41.6px] font-bold sm:text-[36px] sm:leading-[46.8px]">
      Curated{" "}
      <span className="bg-[linear-gradient(135deg,#392C7D_0%,#FF4667_100%)] bg-clip-text text-transparent">
        {text}
      </span>
      <span className="text-brand-pink ml-0.5 animate-pulse font-light">|</span>
    </h2>
  );
}
