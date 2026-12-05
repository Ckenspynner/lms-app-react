import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { PLANNER_SESSION_COOKIE, openPlannerSession } from "@/lib/public-site/planner-auth";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import {
  getPublicPlanStatus,
  plannerConfigured,
  recordToJar,
} from "@/lib/public-site/planner-session";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ taskId: string }> },
) {
  const session = openPlannerSession(
    request.cookies.get(PLANNER_SESSION_COOKIE)?.value,
  );
  const shared = plannerBffEnabled() && plannerConfigured();

  if (!session && !shared) {
    return NextResponse.json(
      { status: "failed", error: "Sign in to Planner to check generation progress." },
      { status: 401 },
    );
  }

  const { taskId } = await params;
  const jar = session ? recordToJar(session.jar) : undefined;

  try {
    const result = await getPublicPlanStatus(taskId, jar);
    return NextResponse.json(result.payload ?? { status: "pending" }, {
      status: result.status,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "failed",
        error:
          error instanceof Error
            ? error.message
            : "Could not reach the public planner service.",
      },
      { status: 502 },
    );
  }
}
