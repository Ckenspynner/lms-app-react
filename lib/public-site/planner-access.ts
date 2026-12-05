import "server-only";

import { redirect } from "next/navigation";

import { getPlannerSessionState } from "@/lib/public-site/planner-auth";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import { plannerConfigured, plannerSharedEmail } from "@/lib/public-site/planner-session";

/**
 * Resolve who is viewing the planner.
 *
 * A per-user encrypted session always wins. When no user is signed in, the
 * shared BFF preview is used only if it is explicitly available; otherwise the
 * visitor is sent to the local sign-in screen.
 */
export async function requirePlannerAccess() {
  const { session } = await getPlannerSessionState();
  const sharedPreview = plannerBffEnabled() && plannerConfigured();

  if (!session && !sharedPreview) {
    redirect("/planner/login");
  }

  return {
    session,
    preview: !session && sharedPreview,
    previewEmail: session ? session.email : (plannerSharedEmail() ?? undefined),
  };
}
