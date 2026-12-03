import { NextResponse } from "next/server";

import { generatePublicPlan, plannerConfigured } from "@/lib/public-site/planner-session";
import { plannerBffEnabled } from "@/lib/public-site/preview";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!plannerBffEnabled()) {
    return NextResponse.json(
      { error: "The public planner BFF is disabled in this environment." },
      { status: 503 },
    );
  }

  if (!plannerConfigured()) {
    return NextResponse.json(
      {
        error:
          "The public planner is not configured. Set PUBLIC_PLANNER_EMAIL and PUBLIC_PLANNER_PASSWORD.",
      },
      { status: 503 },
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

    const result = await generatePublicPlan(incoming);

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
