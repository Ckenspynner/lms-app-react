import type { Metadata } from "next";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { buildMetadata } from "@/lib/metadata";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import { plannerConfigured } from "@/lib/public-site/planner-session";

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
  if (!plannerBffEnabled() || !plannerConfigured()) {
    return (
      <div className="container-page pt-[140px] pb-20">
        <div className="rounded-[16px] border border-[#f5c2c7] bg-[#f8d7da] p-6 text-[#842029]">
          The planner dashboard BFF is not configured.
        </div>
      </div>
    );
  }

  const { tab } = await searchParams;
  const activeTab = tabs.find((item) => item === tab) ?? "learningPlanTab";

  return (
    <PlannerFrame
      src="/api/planner-frame/planner/myplans"
      title="My Plans"
      activeTab={activeTab}
    />
  );
}
