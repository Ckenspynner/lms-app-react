"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds the original marketing site's scroll-reveal behaviour without AOS.
 *
 * Elements opt in with `data-aos="fade-up"` and may set an inline
 * `transitionDelay`. The observer is intentionally global so server components
 * can stay server components.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-aos]"));

    if (reduceMotion) {
      for (const node of nodes) {
        node.classList.add("is-visible");
        const counter = node.querySelector<HTMLElement>("[data-counter]");
        if (counter) {
          counter.textContent = counter.dataset.counter ?? counter.textContent;
        }
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const node = entry.target as HTMLElement;
          node.classList.add("is-visible");
          observeCounters(node);
          observer.unobserve(node);
          window.setTimeout(
            () => {
              node.style.transitionDelay = "0ms";
            },
            900 + parseTransitionDelay(node.style.transitionDelay),
          );
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -120px 0px" },
    );

    for (const node of nodes) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

function parseTransitionDelay(value: string) {
  if (!value) return 0;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function observeCounters(node: HTMLElement) {
  const counters = Array.from(node.querySelectorAll<HTMLElement>("[data-counter]"));

  for (const counter of counters) {
    if (counter.dataset.counted === "true") continue;
    counter.dataset.counted = "true";

    const target = Number(counter.dataset.counter ?? "0");
    if (!Number.isFinite(target) || target <= 0) continue;

    const duration = 1400;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = String(Math.round(target * eased));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        counter.textContent = String(target);
      }
    }

    counter.textContent = "0";
    requestAnimationFrame(tick);
  }
}
