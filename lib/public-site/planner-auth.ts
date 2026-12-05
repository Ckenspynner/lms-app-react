import "server-only";

import { cookies } from "next/headers";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

export const PLANNER_SESSION_COOKIE = "planner_session";
const ALGORITHM = "aes-256-gcm";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export type PlannerSession = {
  email: string;
  name?: string;
  jar: Record<string, string>;
  createdAt: number;
};

function secretKey() {
  const secret =
    process.env.PLANNER_SESSION_SECRET ||
    process.env.PUBLIC_PLANNER_PASSWORD ||
    "tvet-planner-local-session-secret";
  return createHash("sha256").update(secret).digest();
}

export function sealPlannerSession(session: PlannerSession): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, secretKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(session), "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64url");
}

export function openPlannerSession(
  value: string | null | undefined,
): PlannerSession | null {
  if (!value) return null;
  try {
    const raw = Buffer.from(value, "base64url");
    if (raw.length < 29) return null;
    const iv = raw.subarray(0, 12);
    const tag = raw.subarray(12, 28);
    const payload = raw.subarray(28);
    const decipher = createDecipheriv(ALGORITHM, secretKey(), iv);
    decipher.setAuthTag(tag);
    const json = Buffer.concat([decipher.update(payload), decipher.final()]).toString(
      "utf8",
    );
    const parsed = JSON.parse(json) as PlannerSession;
    if (
      !parsed ||
      typeof parsed.email !== "string" ||
      !parsed.jar ||
      typeof parsed.jar !== "object"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export const plannerSessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE_SECONDS,
};

/** Read the encrypted per-user session from the current request. */
export async function getPlannerSessionState() {
  const store = await cookies();
  const session = openPlannerSession(store.get(PLANNER_SESSION_COOKIE)?.value);
  return { session, authenticated: Boolean(session) };
}
