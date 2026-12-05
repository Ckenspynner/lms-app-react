import type { Metadata } from "next";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { requirePlannerAccess } from "@/lib/public-site/planner-access";
import { buildMetadata } from "@/lib/metadata";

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
  const access = await requirePlannerAccess();

  return (
    <PlannerFrame
      src="/api/planner-frame/planner/new"
      title="Create New Learning Plan"
      preview={access.preview}
      previewEmail={access.previewEmail}
    />
  );
}
