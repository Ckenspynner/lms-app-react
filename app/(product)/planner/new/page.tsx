import { History } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PlannerShell } from "@/components/planner/planner-shell";
import { PlannerForm } from "@/components/planner/planner-form";
import { buildMetadata } from "@/lib/metadata";
import { parsePlannerDashboard } from "@/lib/public-site/planner-dashboard";
import {
  fetchPlannerDashboard,
  plannerConfigured,
} from "@/lib/public-site/planner-session";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Create New Learning Plan",
    description: "Generate a structured learning plan for your course.",
    path: "/planner/new",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PlannerNewPlanPage() {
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
      activeTab="learningPlanTab"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h5 className="text-brand-ink text-[20px] font-bold">
            Create New Learning Plan
          </h5>
          <p className="mt-1 text-[14px] text-[#6b7280]">
            Generate a structured learning plan customized for your course.
          </p>
        </div>
        <Link
          href="/planner/myplans"
          className="inline-flex h-[36px] items-center gap-2 rounded-full border border-[#392c7d] px-4 text-[13px] font-medium text-[#392c7d]"
        >
          <History className="h-3.5 w-3.5" /> View History
        </Link>
      </div>

      <PlannerForm chrome={false} showPreviewNotice={false} defaultWeeks={12} />
    </PlannerShell>
  );
}
