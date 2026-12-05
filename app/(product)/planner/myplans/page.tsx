import type { Metadata } from "next";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { requirePlannerAccess } from "@/lib/public-site/planner-access";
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

const tabs = [
  "learningPlanTab",
  "sessionPlanTab",
  "recordOfWorkTab",
  "unitContentTab",
  "toolDevelopmentTab",
  "pcWeightingTab",
];

export default async function PlannerMyPlansPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const access = await requirePlannerAccess();
  const { tab } = await searchParams;
  const activeTab = tabs.find((item) => item === tab) ?? "learningPlanTab";

  return (
    <PlannerFrame
      src="/api/planner-frame/planner/myplans"
      title="My Plans"
      activeTab={activeTab}
      preview={access.preview}
      previewEmail={access.previewEmail}
    />
  );
}
