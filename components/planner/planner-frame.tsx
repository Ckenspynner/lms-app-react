"use client";

import { useCallback, useRef } from "react";

/**
 * Full-viewport surface for the exact upstream planner document.
 *
 * The upstream page is served through the same-origin `/api/planner-frame`
 * proxy, so its original stylesheet, icons, header, sidebar, tabs and inline
 * JavaScript all run unchanged.
 */
export function PlannerFrame({
  src,
  title,
  activeTab,
}: {
  src: string;
  title: string;
  activeTab?: string;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  const activateTab = useCallback(() => {
    if (!activeTab) return;
    const doc = frameRef.current?.contentDocument;
    if (!doc) return;
    const link = doc.querySelector<HTMLAnchorElement>(
      `a[data-bs-toggle="tab"][href="#${activeTab}"]`,
    );
    link?.click();
  }, [activeTab]);

  const handleLoad = useCallback(() => {
    activateTab();
    window.setTimeout(activateTab, 250);
    window.setTimeout(activateTab, 900);
  }, [activateTab]);

  return (
    <iframe
      ref={frameRef}
      src={src}
      title={title}
      onLoad={handleLoad}
      className="fixed inset-0 z-0 h-dvh w-full border-0 bg-white"
      allow="clipboard-read; clipboard-write"
    />
  );
}
