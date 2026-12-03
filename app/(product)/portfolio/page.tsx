import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileDown,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  User,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductHeader } from "@/components/layout/product-header";
import { WorkspaceFooter } from "@/components/layout/workspace-footer";
import { parsePortfolioSummary } from "@/lib/public-site/portfolio-summary";
import {
  fetchPortfolioDashboard,
  portfolioConfigured,
} from "@/lib/public-site/portfolio-session";
import { portfolioPreviewEnabled } from "@/lib/public-site/preview";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "My Portfolio",
    description: "Manage your professional ePortfolio.",
    path: "/portfolio",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const publicBase = "https://tvetschoolms.co.ke";

const sectionIcons = {
  hero: User,
  about: User,
  experience: Briefcase,
  media: ImageIcon,
  contact: MessageSquare,
  academics: BookOpen,
} as const;

const sectionColors = {
  hero: "#6366f1",
  about: "#f43f5e",
  experience: "#fb7185",
  media: "#14b8a6",
  contact: "#8b5cf6",
  academics: "#a855f7",
} as const;

export default async function PortfolioDashboardPage() {
  if (!portfolioPreviewEnabled()) notFound();

  if (!portfolioConfigured()) {
    return (
      <>
        <ProductHeader
          nav={[
            { label: "Home", href: "/" },
            { label: "Marketplace", href: "/marketplace" },
            { label: "My Portfolio", href: "/portfolio", active: true },
          ]}
          actions={[
            { label: "Dashboard", href: `${publicBase}/portfolio/`, variant: "purple" },
            {
              label: "Logout",
              href: `${publicBase}/portfolio/logout/`,
              variant: "outline-pink",
            },
          ]}
        />
        <div className="container-page pt-[140px] pb-20">
          <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
            <h1 className="text-[20px] font-bold">Portfolio BFF not configured</h1>
            <p className="mt-2 text-[15px]">
              Set the server-only portfolio credentials to load the real dashboard.
            </p>
          </div>
        </div>
      </>
    );
  }

  const { status, html } = await fetchPortfolioDashboard();
  if (status !== 200) {
    return (
      <div className="container-page pt-[140px] pb-20">
        <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
          The public portfolio service rejected the current BFF session.
        </div>
      </div>
    );
  }

  const portfolio = parsePortfolioSummary(html, publicBase);

  return (
    <>
      <ProductHeader
        nav={[
          { label: "Home", href: "/" },
          { label: "Marketplace", href: "/marketplace" },
          { label: "My Portfolio", href: "/portfolio", active: true },
        ]}
        actions={[
          {
            label: "Dashboard",
            href: `${publicBase}/portfolio/`,
            variant: "purple",
          },
          {
            label: "Logout",
            href: `${publicBase}/portfolio/logout/`,
            variant: "outline-pink",
          },
        ]}
      />

      <div className="bg-[#f8f9fa] pt-[105px] pb-20">
        <div className="container-page">
          <div className="mt-1 mb-5 overflow-hidden rounded-[16px] bg-[linear-gradient(135deg,#4f46e5_0%,#7c3aed_100%)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="relative flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-white text-[24px] font-bold text-white">
                  <span className="absolute inset-0 rounded-full bg-white/20" />
                  <span className="relative">{portfolio.initials}</span>
                  <span className="absolute right-0 bottom-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#10b981] text-white">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                </span>
                <div>
                  <h1 className="text-[20px] font-semibold text-white">
                    {portfolio.name}
                  </h1>
                  <p className="text-[15px] text-white/80">{portfolio.role}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-2">
                  <span className="text-[13px] font-medium text-white">
                    {portfolio.published ? "Published" : "Draft"}
                  </span>
                  <span
                    role="img"
                    aria-label="Published"
                    className={`relative inline-flex h-5 w-9 items-center rounded-full ${
                      portfolio.published ? "bg-white" : "bg-white/40"
                    }`}
                  >
                    <span
                      className={`absolute h-4 w-4 rounded-full bg-[#4f46e5] transition-all ${
                        portfolio.published ? "right-0.5" : "left-0.5"
                      }`}
                    />
                  </span>
                </div>
                {portfolio.publicUrl ? (
                  <a
                    href={portfolio.publicUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-[42px] items-center gap-2 rounded-full bg-white px-5 text-[14px] font-medium text-[#4f46e5]"
                  >
                    <Eye className="h-4 w-4" /> View Public Portfolio
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[306px_1fr]">
            <aside className="h-fit rounded-[16px] border border-[#e9ecef] bg-white p-5">
              <h6 className="text-brand-ink text-[16px] font-bold">Account</h6>
              <div className="mt-3 border-b border-[#e9ecef] pb-4">
                <a
                  href={`${publicBase}/portfolio/`}
                  className="text-brand-pink flex items-center gap-2 text-[15px] font-semibold"
                >
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </a>
              </div>

              <h6 className="text-brand-ink mt-4 text-[16px] font-bold">Customize</h6>
              <ul className="mt-3 space-y-2">
                {portfolio.sections.map((section) => {
                  const Icon = sectionIcons[section.key as keyof typeof sectionIcons];
                  return (
                    <li key={section.key}>
                      <a
                        href={section.editUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-brand-pink flex items-center gap-2 text-[15px] text-[#6b7280]"
                      >
                        <Icon className="h-4 w-4" />{" "}
                        {section.label.replace("Home / ", "")}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-[#e9ecef] pt-4">
                <h6 className="text-brand-ink text-[16px] font-bold">Settings</h6>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a
                      href={`${publicBase}/portfolio/settings/`}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-brand-pink flex items-center gap-2 text-[15px] text-[#6b7280]"
                    >
                      <Settings className="h-4 w-4" /> Settings
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${publicBase}/portfolio/logout/`}
                      className="hover:text-brand-pink flex items-center gap-2 text-[15px] text-[#6b7280]"
                    >
                      <LogOut className="h-4 w-4" /> Logout
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h5 className="text-brand-ink text-[20px] font-bold">My Portfolio</h5>
                <div className="flex gap-2">
                  <a
                    href={`${publicBase}/portfolio/settings/`}
                    className="inline-flex h-[42px] items-center gap-2 rounded-full border border-[#dee2e6] px-5 text-[14px] font-medium text-[#6b7280]"
                  >
                    <Settings className="h-4 w-4" /> Settings
                  </a>
                  {portfolio.publicUrl ? (
                    <a
                      href={portfolio.publicUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pink h-[42px] px-5 text-[14px]"
                    >
                      <Eye className="h-4 w-4" /> View Public
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="mb-4 rounded-[12px] border border-[#e9ecef] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10b981]/10 text-[#10b981]">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <div>
                      <h6 className="text-brand-ink text-[16px] font-semibold">
                        {portfolio.published ? "Published" : "Draft"}
                      </h6>
                      {portfolio.publicUrl ? (
                        <a
                          href={portfolio.publicUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[14px] text-[#6b7280] underline-offset-2 hover:underline"
                        >
                          {portfolio.publicUrl}
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`${publicBase}/portfolio/export/html/`}
                      className="inline-flex h-[36px] items-center gap-1 rounded-full border border-[#392c7d] px-4 text-[13px] font-medium text-[#392c7d]"
                    >
                      <FileDown className="h-4 w-4" /> HTML
                    </a>
                    <a
                      href={`${publicBase}/portfolio/export/pdf/`}
                      className="inline-flex h-[36px] items-center gap-1 rounded-full border border-[#392c7d] px-4 text-[13px] font-medium text-[#392c7d]"
                    >
                      <Download className="h-4 w-4" /> PDF
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[12px] border border-[#e9ecef] bg-white p-5">
                <h5 className="text-brand-ink border-b border-[#e9ecef] pb-3 text-[18px] font-bold">
                  Customize Portfolio
                </h5>

                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {portfolio.sections.map((section) => {
                    const Icon = sectionIcons[section.key as keyof typeof sectionIcons];
                    const color =
                      sectionColors[section.key as keyof typeof sectionColors];
                    return (
                      <div
                        key={section.key}
                        className="rounded-[8px] border border-[#e9ecef] p-5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full"
                              style={{ backgroundColor: `${color}15`, color }}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <h6 className="text-brand-ink text-[15px] font-semibold">
                              {section.label}
                            </h6>
                          </div>
                          {section.fit ? (
                            <CheckCircle2 className="h-4 w-4 text-[#10b981]" />
                          ) : null}
                        </div>
                        <p className="mt-2 text-[13px] text-[#6b7280]">
                          {section.description}
                        </p>
                        <span className="mt-2 inline-flex rounded bg-[#f43f5e]/5 px-2 py-1 text-[11px] font-semibold text-[#f43f5e] uppercase">
                          {section.default
                            ? "Using Default"
                            : section.customized
                              ? "Customized"
                              : "No items yet"}
                        </span>
                        <div className="mt-3 flex gap-2">
                          <a
                            href={section.editUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-[32px] items-center gap-1 rounded-full bg-[#f43f5e] px-4 text-[13px] font-medium text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" /> Edit
                          </a>
                          <a
                            href={section.previewUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-[32px] items-center gap-1 rounded-full border border-[#f43f5e] px-4 text-[13px] font-medium text-[#f43f5e]"
                          >
                            <Eye className="h-3.5 w-3.5" /> Preview
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 rounded-[12px] border border-[#e9ecef] bg-white p-5">
                <h5 className="text-brand-ink border-b border-[#e9ecef] pb-3 text-[18px] font-bold">
                  Quick Preview
                </h5>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <h6 className="text-brand-ink text-[15px] font-semibold">
                      Current Hero Title
                    </h6>
                    <p className="text-[14px] text-[#6b7280]">{portfolio.heroTitle}</p>
                    <h6 className="text-brand-ink mt-3 text-[15px] font-semibold">
                      Hero Subtitle
                    </h6>
                    <p className="text-[14px] text-[#6b7280]">{portfolio.heroSubtitle}</p>
                  </div>
                  <div>
                    <h6 className="text-brand-ink text-[15px] font-semibold">
                      Profile Image
                    </h6>
                    <p className="text-[14px] text-[#6b7280]">{portfolio.profileImage}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WorkspaceFooter variant="portfolio" />
    </>
  );
}
