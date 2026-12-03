import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Temporary bridges for Phase B product pages. Remove each entry when the
    // local page ships; all other public routes are now served by this app.
    return [
      {
        source: "/try-planner",
        destination: "https://tvetschoolms.co.ke/try-planner/",
        permanent: false,
      },
      {
        source: "/try-portfolio",
        destination: "https://tvetschoolms.co.ke/try-portfolio/",
        permanent: false,
      },
      {
        source: "/marketplace",
        destination: "https://tvetschoolms.co.ke/marketplace/",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
