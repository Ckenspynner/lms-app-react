import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Eye,
  FileText,
  LayoutGrid,
  Lock,
  LockOpen,
  LogOut,
  PlusCircle,
  Store,
  Trash2,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import type { ComponentType } from "react";

import { PlannerHeader } from "@/components/planner/planner-header";
import { WorkspaceFooter } from "@/components/layout/workspace-footer";
import { parsePlannerDashboard } from "@/lib/public-site/planner-dashboard";
import {
  fetchPlannerDashboard,
  plannerConfigured,
} from "@/lib/public-site/planner-session";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "My Plans",
    description: "Manage your generated learning plans.",
    path: "/planner/myplans",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const publicBase = "https://tvetschoolms.co.ke";

const tabs = [
  { key: "learningPlanTab", label: "Learning Plans", icon: FileText },
  { key: "sessionPlanTab", label: "Session Plans", icon: CalendarDays },
  { key: "recordOfWorkTab", label: "Record of Work", icon: ClipboardList },
  { key: "unitContentTab", label: "Unit Content", icon: BookOpen },
  { key: "toolDevelopmentTab", label: "Tool Development", icon: Users },
  { key: "pcWeightingTab", label: "PC Weighting", icon: BarChart3 },
];

export default async function PlannerMyPlansPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  if (!plannerConfigured()) {
    return (
      <div className="container-page pt-[140px] pb-20">
        <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
          The planner dashboard BFF is not configured.
        </div>
      </div>
    );
  }

  const { tab } = await searchParams;
  const activeTab = tabs.some((item) => item.key === tab) ? tab : "learningPlanTab";

  const { status, html } = await fetchPlannerDashboard();
  if (status !== 200) {
    return (
      <div className="container-page pt-[140px] pb-20">
        <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
          The public planner service rejected the current BFF session.
        </div>
      </div>
    );
  }

  const dashboard = parsePlannerDashboard(html, publicBase);

  return (
    <>
      <PlannerHeader name={dashboard.name} initials={dashboard.initials} />

      <div className="bg-[#f8f9fa] pt-[105px] pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[16px] bg-[#392c7d] p-5">
            <div className="absolute inset-y-0 right-0 w-1/3 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.16),transparent_60%)]" />
            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="bg-brand-pink relative flex h-[100px] w-[100px] items-center justify-center rounded-full border-[3px] border-white text-[32px] font-semibold text-white">
                  <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#10b981] text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </span>
                  {dashboard.initials.slice(0, 1)}
                </span>
                <div>
                  <h1 className="text-[20px] font-semibold text-white">
                    {dashboard.name}
                  </h1>
                  <p className="text-[15px] text-white/80">Planner Account</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/try-planner"
                  className="inline-flex h-[42px] items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#392c7d]"
                >
                  Create New Plan
                </a>
                <a
                  href={`${publicBase}/try-planner/logout/`}
                  className="inline-flex h-[42px] items-center gap-2 rounded-full bg-[#ff4667] px-5 text-[14px] font-medium text-white"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[306px_1fr]">
            <aside className="h-fit rounded-[12px] border border-[#e9ecef] bg-white p-5 lg:sticky lg:top-[105px]">
              <h6 className="text-brand-ink text-[16px] font-bold">Planner Menu</h6>
              <div className="mt-3">
                <a
                  href="/planner/myplans"
                  className="text-brand-pink flex items-center gap-2 text-[15px] font-semibold"
                >
                  <LayoutGrid className="h-4 w-4" /> My Plans
                </a>
                <ul className="mt-2 ml-2 space-y-2 border-l-[1.5px] border-[#eaedf1] pl-4">
                  {tabs.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.key}>
                        <a
                          href={`/planner/myplans?tab=${item.key}`}
                          className={`flex items-center gap-1.5 text-[13px] ${
                            activeTab === item.key
                              ? "text-brand-pink font-bold"
                              : "hover:text-brand-pink text-[#6b7280]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" /> {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <ul className="mt-4 space-y-3 border-t border-[#e9ecef] pt-4">
                <li>
                  <a
                    href="/try-planner"
                    className="hover:text-brand-pink flex items-center gap-2 text-[15px] text-[#6b7280]"
                  >
                    <PlusCircle className="h-4 w-4" /> Create New
                  </a>
                </li>
                <li>
                  <a
                    href="/marketplace"
                    className="hover:text-brand-pink flex items-center gap-2 text-[15px] text-[#6b7280]"
                  >
                    <Store className="h-4 w-4" /> Marketplace
                  </a>
                </li>
              </ul>

              <div className="mt-4 border-t border-[#e9ecef] pt-4">
                <h6 className="text-brand-ink text-[16px] font-bold">Account</h6>
                <a
                  href={`${publicBase}/try-planner/logout/`}
                  className="hover:text-brand-pink mt-3 flex items-center gap-2 text-[15px] text-[#6b7280]"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </a>
              </div>
            </aside>

            <div>
              <h5 className="text-brand-ink mb-4 text-[20px] font-bold">
                Planner Documents Dashboard
              </h5>

              <div className="rounded-[12px] border border-[#e9ecef] bg-white">
                <div className="flex flex-wrap gap-1 border-b border-[#e9ecef] px-3 pt-3">
                  {tabs.map((item) => (
                    <a
                      key={item.key}
                      href={`/planner/myplans?tab=${item.key}`}
                      className={`rounded-t-md border-b-2 px-4 py-3 text-[14px] font-medium ${
                        activeTab === item.key
                          ? "border-brand-pink text-brand-pink"
                          : "hover:text-brand-pink border-transparent text-[#392c7d]"
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                <div className="p-5">
                  <div className="mb-4 grid gap-4 md:grid-cols-3">
                    <StatCard
                      icon={FileText}
                      label="Total Plans"
                      value={dashboard.totals.total}
                      color="#4f46e5"
                    />
                    <StatCard
                      icon={CalendarDays}
                      label="Regular Term"
                      value={dashboard.totals.regular}
                      color="#10b981"
                    />
                    <StatCard
                      icon={LayersIcon}
                      label="Modularized"
                      value={dashboard.totals.modularized}
                      color="#7c3aed"
                    />
                  </div>

                  {dashboard.plans.length === 0 ? (
                    <div className="py-16 text-center">
                      <FileText className="mx-auto h-12 w-12 text-[#adb5bd]" />
                      <h3 className="text-brand-ink mt-4 text-[18px] font-semibold">
                        No learning plans generated yet
                      </h3>
                      <a
                        href="/try-planner"
                        className="btn-pink mt-5 h-[42px] px-5 text-[14px]"
                      >
                        Create Your First Plan
                      </a>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
                        <thead>
                          <tr className="bg-[#f8f9fa]">
                            <th className="w-10 px-3 py-3">
                              <input type="checkbox" aria-label="Select all" />
                            </th>
                            <th className="px-3 py-3 font-semibold text-[#4f4f4f]">
                              Created
                            </th>
                            <th className="px-3 py-3 font-semibold text-[#4f4f4f]">
                              Type / Duration
                            </th>
                            <th className="px-3 py-3 font-semibold text-[#4f4f4f]">
                              Status
                            </th>
                            <th className="px-3 py-3 text-center font-semibold text-[#4f4f4f]">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboard.plans.map((plan) => (
                            <tr key={plan.id} className="border-t border-[#e9ecef]">
                              <td className="px-3 py-4">
                                <input
                                  type="checkbox"
                                  aria-label={`Select ${plan.title}`}
                                />
                              </td>
                              <td className="px-3 py-4">
                                <div className="flex items-center gap-3">
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#4f46e5]/10 text-[#4f46e5]">
                                    <FileText className="h-5 w-5" />
                                  </span>
                                  <div>
                                    <p className="text-brand-ink font-medium">
                                      {plan.title}
                                    </p>
                                    <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[#6b7280]">
                                      <CalendarDays className="h-3 w-3" /> {plan.created}
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-3 py-4">
                                <span className="inline-flex items-center gap-1 rounded bg-[#0dcaf0]/10 px-2 py-1 text-[11px] font-semibold text-[#0dcaf0]">
                                  <LayersIcon className="h-3 w-3" />{" "}
                                  {plan.type || "Modularized"}
                                </span>
                                <p className="mt-1 text-[12px] text-[#6b7280]">
                                  {plan.duration}
                                </p>
                              </td>
                              <td className="px-3 py-4">
                                <span className="inline-flex items-center gap-1 rounded bg-[#ffc107]/10 px-2 py-1 text-[11px] font-semibold text-[#b58105]">
                                  <Lock className="h-3 w-3" /> {plan.status || "Locked"}
                                </span>
                              </td>
                              <td className="px-3 py-4">
                                <div className="flex items-center justify-center gap-2">
                                  <a
                                    href={plan.viewUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:border-brand-pink hover:text-brand-pink flex h-8 w-8 items-center justify-center rounded-full border border-[#dee2e6] text-[#6b7280]"
                                    aria-label={`View ${plan.title}`}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </a>
                                  {!/locked/i.test(plan.status) ? (
                                    <button
                                      type="button"
                                      aria-label={`Unlock ${plan.title}`}
                                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dee2e6] text-[#10b981]"
                                    >
                                      <LockOpen className="h-4 w-4" />
                                    </button>
                                  ) : null}
                                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#dee2e6] text-[#ff4667]">
                                    <Trash2 className="h-4 w-4" />
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {dashboard.plans.length > 0 ? (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#6b7280]">
                      <span>
                        Showing 1–{dashboard.plans.length} of {dashboard.plans.length}{" "}
                        plans
                      </span>
                      {dashboard.plans.length > 10 ? (
                        <div className="flex items-center gap-1">
                          <button className="flex h-8 w-8 items-center justify-center rounded border border-[#dee2e6]">
                            ‹
                          </button>
                          <span className="bg-brand-pink flex h-8 w-8 items-center justify-center rounded-full text-white">
                            1
                          </span>
                          <button className="flex h-8 w-8 items-center justify-center rounded border border-[#dee2e6]">
                            ›
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WorkspaceFooter variant="planner" />
    </>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-[8px] bg-[#f8f9fa] p-4">
      <span
        className="flex h-12 w-12 items-center justify-center rounded-[10px] text-white"
        style={{ backgroundColor: color }}
      >
        <Icon className="h-6 w-6" />
      </span>
      <div>
        <p className="text-[12px] text-[#6b7280]">{label}</p>
        <p className="text-brand-ink text-[22px] font-bold">{value}</p>
      </div>
    </div>
  );
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}
