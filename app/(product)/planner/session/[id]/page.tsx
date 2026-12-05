import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { buildMetadata } from "@/lib/metadata";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import { plannerConfigured } from "@/lib/public-site/planner-session";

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
    <PlannerFrame
      src={`/api/planner-frame/try-planner/session/${id}/view`}
      title="Session Plan"
    />
  );
}
