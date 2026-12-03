import { NextResponse } from "next/server";

import { getPublicPlanStatus, plannerConfigured } from "@/lib/public-site/planner-session";
import { plannerBffEnabled } from "@/lib/public-site/preview";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ taskId: string }> },
) {
  if (!plannerBffEnabled()) {
    return NextResponse.json(
      { error: "The public planner BFF is disabled in this environment." },
      { status: 503 },
    );
  }

  if (!plannerConfigured()) {
    return NextResponse.json(
      { error: "The public planner is not configured." },
      { status: 503 },
    );
  }

  const { taskId } = await params;

  try {
    const result = await getPublicPlanStatus(taskId);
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
