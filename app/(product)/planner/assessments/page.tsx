import type { Metadata } from "next";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { requirePlannerAccess } from "@/lib/public-site/planner-access";
import { buildMetadata } from "@/lib/metadata";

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
  const access = await requirePlannerAccess();

  return (
    <PlannerFrame
      src="/api/planner-frame/planner/myplans"
      title="Assessments"
      activeTab="toolDevelopmentTab"
      preview={access.preview}
      previewEmail={access.previewEmail}
    />
  );
}
