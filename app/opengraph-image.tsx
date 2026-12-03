import { ImageResponse } from "next/og";

export const alt = "TvetSchooLms — TVET Learning Management System";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "linear-gradient(135deg, #392C7D 0%, #1A1A2E 100%)",
        color: "#ffffff",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: "#FF4667",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          T
        </div>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
          TvetSchooLms
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          The standard-compliant LMS for TVET institutions
        </div>
        <div style={{ fontSize: 28, color: "rgba(255,255,255,0.72)", maxWidth: 920 }}>
          CBET assessments, e-portfolios, AI learning plans and online exams in one
          branded platform.
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            borderRadius: 999,
            background: "#FF4667",
            padding: "14px 26px",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          Launch in minutes
        </div>
        <div style={{ fontSize: 22, color: "rgba(255,255,255,0.6)" }}>
          tvetschoolms.co.ke
        </div>
      </div>
    </div>,
    size,
  );
}
