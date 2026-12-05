import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { requirePlannerAccess } from "@/lib/public-site/planner-access";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Session Plan",
    description: "View and edit the generated session plan.",
    path: "/planner/session",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PlannerSessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const access = await requirePlannerAccess();

  return (
    <PlannerFrame
      src={`/api/planner-frame/try-planner/session/${id}/view`}
      title="Session Plan"
      preview={access.preview}
      previewEmail={access.previewEmail}
    />
  );
}
