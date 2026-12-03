import { NextResponse } from "next/server";

import { signupSchema } from "@/lib/validation/public-forms";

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

  const parsed = signupSchema.safeParse(payload);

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
    return NextResponse.json({
      ok: true,
      demo: true,
      organization: {
        name: parsed.data.organization_name,
        subdomain: parsed.data.subdomain,
        adminEmail: parsed.data.email,
      },
    });
  }

  return NextResponse.json(
    {
      ok: false,
      message:
        "Account creation is not connected yet. The LMS API integration is pending approval.",
    },
    { status: 503 },
  );
}
