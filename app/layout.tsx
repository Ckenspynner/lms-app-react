import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "TVET Learning Management System (LMS) & ePOE Platform | TvetSchoolLMS",
    template: "%s | TvetSchoolLMS",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  keywords: [
    "tvet lms",
    "lms kenya",
    "cbet lms",
    "epoe platform",
    "portfolio of evidence",
    "cdacc",
    "tveta",
    "online exams",
    "lesson planner",
    "school lms",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: "/brand/favicon.png",
    apple: "/brand/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "TVET Learning Management System (LMS) & ePOE Platform | TvetSchoolLMS",
    description: siteConfig.description,
    images: [{ url: "/brand/logo.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TVET Learning Management System (LMS) & ePOE Platform | TvetSchoolLMS",
    description: siteConfig.description,
    images: ["/brand/logo.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#392c7d",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <noscript>
          <style>{`[data-aos]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
