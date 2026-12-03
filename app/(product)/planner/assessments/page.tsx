import { CalendarDays, GraduationCap, Search, Sparkles } from "lucide-react";
import type { Metadata } from "next";

import { PlannerShell } from "@/components/planner/planner-shell";
import { buildMetadata } from "@/lib/metadata";
import { parsePlannerDashboard } from "@/lib/public-site/planner-dashboard";
import {
  fetchPlannerDashboard,
  plannerConfigured,
} from "@/lib/public-site/planner-session";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Assessments",
    description: "Create and manage planner assessments.",
    path: "/planner/assessments",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PlannerAssessmentsPage() {
  if (!plannerConfigured()) {
    return (
      <div className="container-page pt-[140px] pb-20">
        <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
          The planner dashboard BFF is not configured.
        </div>
      </div>
    );
  }

  const { status, html } = await fetchPlannerDashboard();
  const dashboard =
    status === 200
      ? parsePlannerDashboard(html, "https://tvetschoolms.co.ke")
      : {
          name: "Planner",
          initials: "PL",
          plans: [],
          totals: { total: 0, regular: 0, modularized: 0 },
        };

  return (
    <PlannerShell
      name={dashboard.name}
      initials={dashboard.initials}
      activeTab="toolDevelopmentTab"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Stat icon={GraduationCap} label="Total Assessments" value={0} color="#4f46e5" />
        <Stat
          icon={CalendarDays}
          label="Continuous Tests (CATs)"
          value={0}
          color="#10b981"
        />
        <Stat icon={Sparkles} label="Final Exams" value={0} color="#7c3aed" />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-[360px]">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#adb5bd]" />
          <input
            placeholder="Search assessments..."
            className="focus:border-brand-purple h-10 w-full rounded-md border border-[#dee2e6] bg-white pr-3 pl-9 text-[14px] outline-none"
          />
        </div>
        <button
          type="button"
          className="inline-flex h-[38px] items-center gap-2 rounded-full bg-[#342777] px-5 text-[13px] font-medium text-white"
        >
          <Sparkles className="h-3.5 w-3.5" /> Create Assessment
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-[8px] border border-[#e9ecef]">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="bg-[#f8f9fa]">
              <th className="px-4 py-3 font-semibold text-[#191919]">Created</th>
              <th className="px-4 py-3 font-semibold text-[#191919]">Type / Duration</th>
              <th className="px-4 py-3 font-semibold text-[#191919]">Status</th>
              <th className="px-4 py-3 font-semibold text-[#191919]">Actions</th>
            </tr>
          </thead>
        </table>

        <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
          <GraduationCap className="h-16 w-16 text-[#9aa3af]" strokeWidth={1.4} />
          <h3 className="text-brand-ink mt-4 text-[18px] font-semibold">
            No assessments generated yet
          </h3>
          <p className="mt-1 text-[13px] text-[#6b7280]">
            Syllabus-aligned CATs and exams generated using background AI.
          </p>
          <button
            type="button"
            className="mt-5 inline-flex h-[38px] items-center gap-2 rounded-full bg-[#342777] px-5 text-[13px] font-medium text-white"
          >
            <Sparkles className="h-3.5 w-3.5" /> Create First Assessment
          </button>
        </div>
      </div>
    </PlannerShell>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: typeof GraduationCap;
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
