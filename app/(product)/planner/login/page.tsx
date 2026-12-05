import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { PlannerFrame } from "@/components/planner/planner-frame";
import { getPlannerSessionState } from "@/lib/public-site/planner-auth";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Planner Sign In",
    description: "Sign in to your Planner account.",
    path: "/planner/login",
  }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PlannerLoginPage() {
  const { authenticated } = await getPlannerSessionState();
  if (authenticated) {
    redirect("/planner/myplans");
  }

  return <PlannerFrame src="/api/planner-frame/planner/login" title="Planner sign in" />;
}
