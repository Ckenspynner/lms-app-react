"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

const TAB_IDS = new Set([
  "learningPlanTab",
  "sessionPlanTab",
  "recordOfWorkTab",
  "unitContentTab",
  "toolDevelopmentTab",
  "pcWeightingTab",
]);

function framePathToLocal(path: string): string | null {
  let url: URL;
  try {
    url = new URL(path, "http://planner.local");
  } catch {
    return null;
  }

  let pathname = url.pathname.replace(/^\/api\/planner-frame/, "");
  if (!pathname.startsWith("/")) pathname = `/${pathname}`;
  const hash = url.hash.replace(/^#/, "");

  if (/^\/planner\/myplans\/?$/.test(pathname)) {
    return TAB_IDS.has(hash) ? `/planner/myplans?tab=${hash}` : "/planner/myplans";
  }
  if (/^\/planner\/new\/?$/.test(pathname)) return "/planner/new";
  if (/^\/planner\/assessments\/?$/.test(pathname)) return "/planner/assessments";
  if (/^\/try-planner\/profile\/?$/.test(pathname)) return "/planner/profile";

  const plan = pathname.match(/^\/try-planner\/plan\/(\d+)(?:\/|$)/);
  if (plan) return `/planner/plan/${plan[1]}`;

  const session = pathname.match(/^\/try-planner\/session\/(\d+)(?:\/|$)/);
  if (session) return `/planner/session/${session[1]}`;

  return null;
}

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
  preview,
  previewEmail,
}: {
  src: string;
  title: string;
  activeTab?: string;
  preview?: boolean;
  previewEmail?: string;
}) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const router = useRouter();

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

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      const frameWindow = frameRef.current?.contentWindow;
      if (!frameWindow || event.source !== frameWindow) return;
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "planner:location" && typeof data.path === "string") {
        const local = framePathToLocal(data.path);
        if (!local) return;
        const current = `${window.location.pathname}${window.location.search}`;
        if (current !== local) {
          window.history.replaceState(null, "", local);
        }
        return;
      }

      if (data.type === "planner:logout") {
        void fetch("/api/public/planner/session", { method: "DELETE" }).finally(() => {
          router.push("/planner/login");
        });
        return;
      }

      if (data.type === "planner:login-success") {
        router.push("/planner/myplans");
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [router]);

  return (
    <>
      <iframe
        ref={frameRef}
        src={src}
        title={title}
        onLoad={handleLoad}
        className="fixed inset-0 z-0 h-dvh w-full border-0 bg-white"
        allow="clipboard-read; clipboard-write"
      />
      {preview ? (
        <div className="fixed bottom-4 left-4 z-10 flex items-center gap-3 rounded-full border border-[#e7e7e7] bg-white/95 px-4 py-2 text-[12px] shadow-[0_6px_20px_rgba(0,0,0,0.12)] backdrop-blur">
          <span className="text-[#5d5d5d]">
            Preview account{previewEmail ? ` · ${previewEmail}` : ""}
          </span>
          <a
            href="/planner/login"
            className="font-semibold text-[#392c7d] hover:underline"
          >
            Sign in
          </a>
        </div>
      ) : null}
    </>
  );
}
