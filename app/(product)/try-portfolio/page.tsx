import {
  Download,
  Eye,
  FileSearch,
  Palette,
  Share2,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ProductHeader } from "@/components/layout/product-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "E-Portfolio - Show-off Your Skills",
  description:
    "Automatically generate a professional e-portfolio from your coursework and achievements.",
  path: "/try-portfolio",
});

const portfolioLogin = "https://tvetschoolms.co.ke/portfolio/login/";
const portfolioSignup = "https://tvetschoolms.co.ke/portfolio/signup/";

const capabilities: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: WandSparkles,
    title: "Auto-Generation",
    body: "Your coursework, project media, and grades are automatically compiled into a beautiful layout.",
  },
  {
    icon: FileSearch,
    title: "Evidence-Based",
    body: "Upload photos, videos, and documents as evidence of your practical skills and competencies.",
  },
  {
    icon: Share2,
    title: "Shareable Link",
    body: "Get a unique public URL (e.g., portfolio/your-name) to share with potential employers or on LinkedIn.",
  },
  {
    icon: Palette,
    title: "Customizable",
    body: "Choose from multiple templates and customize sections to highlight your specific strengths.",
  },
  {
    icon: Download,
    title: "Export Ready",
    body: "Download your portfolio as a professional PDF for offline sharing or printing.",
  },
  {
    icon: Eye,
    title: "Privacy Controls",
    body: "You decide which sections are public and which are private. You are in full control of your data.",
  },
];

export default function PortfolioIntroPage() {
  return (
    <>
      <ProductHeader
        nav={[
          { label: "Home", href: "/try-portfolio", active: true },
          { label: "Dashboard", href: portfolioLogin, external: true },
          { label: "Customize", href: portfolioLogin, external: true },
        ]}
        actions={[
          {
            label: "Log In",
            href: portfolioLogin,
            variant: "outline",
            external: true,
            icon: "login",
          },
          {
            label: "Try Portfolio",
            href: portfolioSignup,
            variant: "primary",
            external: true,
            icon: "user",
          },
        ]}
      />

      <section className="relative overflow-hidden pt-[120px] pb-20">
        <Image
          src="/brand/bg/bg-3.png"
          alt=""
          width={1187}
          height={1843}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 w-[900px] max-w-none opacity-60"
        />
        <Image
          src="/brand/bg/bg-4.png"
          alt=""
          width={1109}
          height={1310}
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 w-[900px] max-w-none opacity-60"
        />

        <div className="container-page relative grid items-center gap-6 lg:grid-cols-2">
          <div data-aos="fade-up">
            <span className="bg-brand-pink/10 text-brand-pink inline-block rounded-full px-5 py-2 text-[14px] font-semibold">
              ✨ New Feature
            </span>
            <h1 className="text-brand-ink mt-4 text-[38px] leading-[1.18] font-bold sm:text-[50px] sm:leading-[65px]">
              Professional <span className="text-brand-pink">E-Portfolios</span> for
              Students &amp; Trainers
            </h1>
            <p className="mt-4 mb-6 max-w-[636px] text-[18px] leading-[27px] text-[#677788]">
              Automatically generate a stunning professional portfolio from your
              coursework and achievements. Stand out to employers and colleagues.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={portfolioSignup}
                className="btn-pink h-[46px] rounded-[24px] px-5 text-[15px]"
              >
                <WandSparkles className="h-4 w-4" /> Create My Portfolio
              </a>
              <a
                href={portfolioLogin}
                className="btn-outline-purple h-[46px] rounded-[24px] px-5 text-[15px]"
              >
                Sign In
              </a>
            </div>
          </div>

          <div data-aos="fade-up" style={{ transitionDelay: "100ms" }}>
            <Image
              src="/brand/feature/feature-15-v6.png"
              alt="Portfolio preview"
              width={1467}
              height={944}
              priority
              className="h-auto w-full rounded-[16px] shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9fa] py-20">
        <div className="container-page">
          <div className="mx-auto max-w-[700px] text-center" data-aos="fade-up">
            <span className="text-brand-pink text-[14px] font-bold tracking-[0.08em] uppercase">
              Capabilities
            </span>
            <h2 className="text-brand-ink mt-2 text-[36px] leading-[46.8px] font-bold">
              Why You Need an E-Portfolio
            </h2>
            <p className="mt-3 text-[15px] leading-[22.5px] text-[#677788]">
              Designed specifically for technical and vocational education, our portfolio
              system helps you document your journey professionally.
            </p>
          </div>

          <div className="mt-[40px] grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <div
                key={item.title}
                className="leaf-card"
                data-aos="fade-up"
                style={{ transitionDelay: `${(index % 3) * 90}ms` }}
              >
                <span className="leaf-card-icon">
                  <item.icon className="h-8 w-8" />
                </span>
                <h5 className="text-brand-ink text-[20px] leading-[26px] font-bold">
                  {item.title}
                </h5>
                <p className="mt-3 text-[15px] leading-[22.5px] text-[#677788]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-[100px] text-center">
        <Image
          src="/brand/bg/bg-3.png"
          alt=""
          width={1187}
          height={1843}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 w-[900px] max-w-none opacity-70"
        />
        <Image
          src="/brand/bg/bg-4.png"
          alt=""
          width={1109}
          height={1310}
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 w-[900px] max-w-none opacity-70"
        />
        <div className="container-page relative mx-auto max-w-[850px]" data-aos="fade-up">
          <h2 className="text-brand-ink text-[36px] leading-[46.8px] font-bold">
            Ready to Build Your Digital Legacy?
          </h2>
          <p className="mt-4 mb-6 text-[18px] leading-[27px] text-[#677788]">
            Join thousands of students and trainers using TvetSchooLms to showcase their
            professional journey.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={portfolioSignup}
              className="btn-pink h-[50px] rounded-[24px] px-6 text-[15px]"
            >
              Start 30-Day Free Trial
            </a>
            <Link
              href="/"
              className="btn-outline-purple h-[50px] rounded-[24px] px-6 text-[15px]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
