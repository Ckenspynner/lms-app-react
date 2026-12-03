"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const documentStyles = `
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="/vendor/iconsax/iconsax.css">
  <style>
    html, body { margin: 0; padding: 0; background: #fff; }
    body {
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, sans-serif;
      font-size: 15px;
      color: #5d5d5d;
      padding: 8px;
    }
    h6 { color: #191919; }
    .table { margin-bottom: 0; }
    .table > :not(caption) > * > * { padding: 20px 15px; }
    .table thead th {
      background: #f8f9fa;
      color: #191919;
      font-size: 14px;
      font-weight: 600;
      line-height: 21px;
      vertical-align: middle;
      padding: 20px 15px;
      white-space: nowrap;
    }
    .table td {
      font-size: 14px;
      line-height: 21px;
      vertical-align: top;
      padding: 20px 15px;
    }
    a { color: #392c7d; }
    .btn-secondary { background-color: #392c7d; border-color: #392c7d; }
    .btn-secondary:hover { background-color: #ff4667; border-color: #ff4667; }
  </style>
`;

function buildDocument(html: string, origin: string) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <base href="https://tvetschoolms.co.ke/" />
  ${documentStyles.replace("/vendor/iconsax/iconsax.css", `${origin}/vendor/iconsax/iconsax.css`)}
</head>
<body>
  ${html}
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script>
    var actionBar = document.querySelector('body > div.d-flex');
    if (actionBar && actionBar.querySelector('h6')) actionBar.remove();
    document.querySelectorAll('a[href]').forEach(function (link) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noreferrer');
    });
    function sendPlanHeight() {
      parent.postMessage(
        { type: 'plan-height', height: document.documentElement.scrollHeight },
        '*'
      );
    }
    window.addEventListener('load', function () {
      sendPlanHeight();
      setTimeout(sendPlanHeight, 400);
      setTimeout(sendPlanHeight, 1200);
      setTimeout(sendPlanHeight, 2500);
    });
    if (window.ResizeObserver) {
      new ResizeObserver(sendPlanHeight).observe(document.body);
    }
  </script>
</body>
</html>`;
}

export function PlanDocument({ html, title }: { html: string; title: string }) {
  const [height, setHeight] = useState(900);
  const frame = useRef<HTMLIFrameElement | null>(null);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const srcDoc = useMemo(() => buildDocument(html, origin), [html, origin]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.data?.type !== "plan-height") return;
      const next = Number(event.data.height);
      if (Number.isFinite(next) && next > 0) setHeight(next + 24);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame}
      title={title}
      srcDoc={srcDoc}
      sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
      onLoad={() => {
        const measure = () => {
          const doc = frame.current?.contentDocument;
          if (!doc) return;
          const next = Math.max(
            doc.documentElement.scrollHeight,
            doc.body.scrollHeight,
            600,
          );
          setHeight(next + 24);
        };
        measure();
        window.setTimeout(measure, 500);
        window.setTimeout(measure, 1500);
      }}
      className="w-full rounded-lg border border-[#e9ecef] bg-white"
      style={{ height }}
    />
  );
}
