import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  jarFromCookieHeader,
  jarToRecord,
  loginPlannerUser,
  validatePlannerJar,
} from "@/lib/public-site/planner-session";
import {
  PLANNER_SESSION_COOKIE,
  openPlannerSession,
  plannerSessionCookieOptions,
  sealPlannerSession,
  type PlannerSession,
} from "@/lib/public-site/planner-auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = openPlannerSession(
    request.cookies.get(PLANNER_SESSION_COOKIE)?.value,
  );

  return NextResponse.json({
    authenticated: Boolean(session),
    email: session?.email ?? null,
    name: session?.name ?? null,
  });
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as
    | { email?: unknown; password?: unknown; cookies?: unknown }
    | null;

  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const cookieInput =
    typeof body?.cookies === "string" ? body.cookies.trim() : "";

  let session: PlannerSession;

  try {
    if (cookieInput) {
      const header = cookieInput.includes("=")
        ? cookieInput
        : `sessionid=${cookieInput}`;
      const jar = jarFromCookieHeader(header);
      const result = await validatePlannerJar(jar);
      if (!result.valid) {
        return NextResponse.json(
          {
            error:
              "That session could not be verified. Copy the sessionid cookie from a signed-in tvetschoolms.co.ke tab and try again.",
          },
          { status: 401 },
        );
      }
      session = {
        email: email || result.email || "",
        name: result.name,
        jar: jarToRecord(jar),
        createdAt: Date.now(),
      };
    } else {
      if (!email || !password) {
        return NextResponse.json(
          { error: "Email and password are required." },
          { status: 400 },
        );
      }
      const jar = await loginPlannerUser(email, password);
      const result = await validatePlannerJar(jar);
      session = {
        email,
        name: result.valid ? result.name : undefined,
        jar: jarToRecord(jar),
        createdAt: Date.now(),
      };
    }
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Could not sign in to Planner.",
      },
      { status: 401 },
    );
  }

  const response = NextResponse.json({
    status: "success",
    email: session.email,
    name: session.name ?? null,
  });
  response.cookies.set(
    PLANNER_SESSION_COOKIE,
    sealPlannerSession(session),
    plannerSessionCookieOptions,
  );
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ status: "logged_out" });
  response.cookies.set(PLANNER_SESSION_COOKIE, "", {
    ...plannerSessionCookieOptions,
    maxAge: 0,
  });
  return response;
}
