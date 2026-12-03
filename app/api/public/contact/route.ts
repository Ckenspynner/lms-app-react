import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/validation/public-forms";

const demoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please correct the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  if (demoMode) {
    return NextResponse.json({ ok: true, demo: true });
  }

  return NextResponse.json(
    {
      ok: false,
      message:
        "Contact delivery is not connected yet. The LMS API integration is pending approval.",
    },
    { status: 503 },
  );
}
