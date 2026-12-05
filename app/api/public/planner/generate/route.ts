import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { PLANNER_SESSION_COOKIE, openPlannerSession } from "@/lib/public-site/planner-auth";
import { plannerBffEnabled } from "@/lib/public-site/preview";
import {
  generatePublicPlan,
  plannerConfigured,
  recordToJar,
} from "@/lib/public-site/planner-session";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const session = openPlannerSession(
    request.cookies.get(PLANNER_SESSION_COOKIE)?.value,
  );
  const shared = plannerBffEnabled() && plannerConfigured();

  if (!session && !shared) {
    return NextResponse.json(
      { error: "Sign in to Planner before generating a plan." },
      { status: 401 },
    );
  }

  try {
    const incoming = await request.formData();
    const syllabus = incoming.get("syllabus_document");

    if (!(syllabus instanceof File) || syllabus.size === 0) {
      return NextResponse.json(
        { error: "Upload a curriculum PDF or DOCX before generating a plan." },
        { status: 400 },
      );
    }

    if (syllabus.size > 15 * 1024 * 1024) {
      return NextResponse.json(
        { error: "The curriculum file must be 15 MB or smaller." },
        { status: 413 },
      );
    }

    const jar = session ? recordToJar(session.jar) : undefined;
    const result = await generatePublicPlan(incoming, jar);

    return NextResponse.json(result.payload ?? { error: "Unexpected planner response." }, {
      status: result.status,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not reach the public planner service.",
      },
      { status: 502 },
    );
  }
}
