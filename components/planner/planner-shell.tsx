import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  LayoutGrid,
  LogOut,
  PlusCircle,
  Store,
  Users,
} from "lucide-react";
import Link from "next/link";

import { PlannerHeader } from "@/components/planner/planner-header";
import { WorkspaceFooter } from "@/components/layout/workspace-footer";

export const plannerTabs = [
  { key: "learningPlanTab", label: "Learning Plans", icon: FileText },
  { key: "sessionPlanTab", label: "Session Plans", icon: CalendarDays },
  { key: "recordOfWorkTab", label: "Record of Work", icon: ClipboardList },
  { key: "unitContentTab", label: "Unit Content", icon: BookOpen },
  { key: "toolDevelopmentTab", label: "Tool Development", icon: Users },
  { key: "pcWeightingTab", label: "PC Weighting", icon: BarChart3 },
];

const publicBase = "https://tvetschoolms.co.ke";

export function PlannerShell({
  name,
  initials,
  activeTab,
  children,
}: {
  name: string;
  initials: string;
  activeTab: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PlannerHeader name={name} initials={initials} />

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
                  {initials.slice(0, 1)}
                </span>
                <div>
                  <h1 className="text-[20px] font-semibold text-white">{name}</h1>
                  <p className="text-[15px] text-white/80">Planner Account</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/planner/new"
                  className="inline-flex h-[42px] items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#392c7d]"
                >
                  Create New Plan
                </Link>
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
                <Link
                  href="/planner/myplans"
                  className="text-brand-pink flex items-center gap-2 text-[15px] font-semibold"
                >
                  <LayoutGrid className="h-4 w-4" /> My Plans
                </Link>
                <ul className="mt-2 ml-2 space-y-2 border-l-[1.5px] border-[#eaedf1] pl-4">
                  {plannerTabs.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.key}>
                        <Link
                          href={`/planner/myplans?tab=${item.key}`}
                          className={`flex items-center gap-1.5 text-[13px] ${
                            activeTab === item.key
                              ? "text-brand-pink font-bold"
                              : "hover:text-brand-pink text-[#6b7280]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" /> {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <ul className="mt-4 space-y-3 border-t border-[#e9ecef] pt-4">
                <li>
                  <Link
                    href="/planner/new"
                    className="text-brand-pink flex items-center gap-2 text-[15px] font-medium"
                  >
                    <PlusCircle className="h-4 w-4" /> Create New
                  </Link>
                </li>
                <li>
                  <Link
                    href="/marketplace"
                    className="hover:text-brand-pink flex items-center gap-2 text-[15px] text-[#6b7280]"
                  >
                    <Store className="h-4 w-4" /> Marketplace
                  </Link>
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
                  {plannerTabs.map((item) => (
                    <Link
                      key={item.key}
                      href={`/planner/myplans?tab=${item.key}`}
                      className={`rounded-t-md border-b-2 px-4 py-3 text-[14px] font-medium ${
                        activeTab === item.key
                          ? "border-brand-pink text-brand-pink"
                          : "hover:text-brand-pink border-transparent text-[#392c7d]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="p-5">{children}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WorkspaceFooter variant="planner" />
    </>
  );
}
