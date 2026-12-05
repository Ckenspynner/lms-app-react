import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { requirePlannerAccess } from "@/lib/public-site/planner-access";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Learning Plan",
    description: "View and edit your generated learning plan.",
    path: "/planner/plan",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PlannerPlanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const access = await requirePlannerAccess();

  return (
    <PlannerFrame
      src={`/api/planner-frame/try-planner/plan/${id}/view`}
      title="Learning Plan"
      preview={access.preview}
      previewEmail={access.previewEmail}
    />
  );
}
