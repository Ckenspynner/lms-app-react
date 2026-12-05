import type { Metadata } from "next";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { buildMetadata } from "@/lib/metadata";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import { plannerConfigured } from "@/lib/public-site/planner-session";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Create New Learning Plan",
    description: "Generate a structured learning plan for your course.",
    path: "/planner/new",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function PlannerNewPlanPage() {
  if (!plannerBffEnabled() || !plannerConfigured()) {
    return (
      <div className="container-page pt-[140px] pb-20">
        <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
          The planner dashboard BFF is not configured.
        </div>
      </div>
    );
  }

  return (
    <PlannerFrame src="/api/planner-frame/planner/new" title="Create New Learning Plan" />
  );
}
