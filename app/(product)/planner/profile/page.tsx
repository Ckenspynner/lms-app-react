import type { Metadata } from "next";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { requirePlannerAccess } from "@/lib/public-site/planner-access";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Planner Profile",
    description: "Manage your generated learning plans.",
    path: "/planner/profile",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PlannerProfilePage() {
  const access = await requirePlannerAccess();

  return (
    <PlannerFrame
      src="/api/planner-frame/try-planner/profile"
      title="Planner profile"
      preview={access.preview}
      previewEmail={access.previewEmail}
    />
  );
}
