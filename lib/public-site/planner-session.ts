import "server-only";

export type PlannerCookieJar = Map<string, string>;

type SessionCache = {
  cookies: PlannerCookieJar;
  expiresAt: number;
};

const BASE_URL =
  process.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tvetschoolms.co.ke";
const EMAIL = process.env.PUBLIC_PLANNER_EMAIL;
const PASSWORD = process.env.PUBLIC_PLANNER_PASSWORD;
const SESSION_TTL_MS = 20 * 60 * 1000;

const DEMO_SESSION_COOKIE = process.env.PUBLIC_PLANNER_SESSION_COOKIE;

let cache: SessionCache | null = null;
let pendingLogin: Promise<PlannerCookieJar> | null = null;

export function jarFromCookieHeader(value: string): PlannerCookieJar {
  const jar: PlannerCookieJar = new Map();
  for (const pair of value.split(";")) {
    const index = pair.indexOf("=");
    if (index <= 0) continue;
    jar.set(pair.slice(0, index).trim(), pair.slice(index + 1).trim());
  }
  return jar;
}

export function jarToRecord(jar: PlannerCookieJar): Record<string, string> {
  return Object.fromEntries(jar.entries());
}

export function recordToJar(record: Record<string, string>): PlannerCookieJar {
  return new Map(Object.entries(record));
}

function assertConfigured() {
  if (!EMAIL || !PASSWORD) {
    throw new Error(
      "Planner service credentials are not configured. Set PUBLIC_PLANNER_EMAIL and PUBLIC_PLANNER_PASSWORD.",
    );
  }
}

function parseSetCookies(headers: Headers, jar: PlannerCookieJar) {
  const getSetCookie = (headers as Headers & { getSetCookie?: () => string[] })
    .getSetCookie;
  const values = getSetCookie ? getSetCookie.call(headers) : [];
  const raw = values.length > 0 ? values : [headers.get("set-cookie") ?? ""];

  for (const header of raw) {
    if (!header) continue;
    for (const part of header.split(/,(?=[^;,]+=)/g)) {
      const [pair] = part.split(";");
      const index = pair.indexOf("=");
      if (index <= 0) continue;
      const name = pair.slice(0, index).trim();
      const value = pair.slice(index + 1).trim();
      if (name) jar.set(name, value);
    }
  }
}

function cookieHeader(jar: PlannerCookieJar) {
  return Array.from(jar.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

async function performLogin(email: string, password: string): Promise<PlannerCookieJar> {
  const jar: PlannerCookieJar = new Map();
  const loginUrl = `${BASE_URL}/planner/login/`;

  // The public login page is Google-only and renders no CSRF token, so obtain
  // one from the planner signup page (which renders a normal Django form).
  const signupPage = await fetch(`${BASE_URL}/planner/signup/`, {
    redirect: "manual",
    headers: { "User-Agent": "TvetSchooLms-React-BFF/1.0" },
    cache: "no-store",
  });
  parseSetCookies(signupPage.headers, jar);
  const signupHtml = await signupPage.text();
  const tokenMatch = signupHtml.match(
    /name=["']csrfmiddlewaretoken["'][^>]*value=["']([^"']+)["']/i,
  );
  const csrfToken = tokenMatch?.[1] ?? jar.get("csrftoken");

  if (!csrfToken) {
    throw new Error("Could not obtain a CSRF token from the public planner.");
  }

  // Seed the login page cookies (session/CSRF) before posting.
  const loginPage = await fetch(loginUrl, {
    redirect: "manual",
    headers: {
      Cookie: cookieHeader(jar),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    cache: "no-store",
  });
  parseSetCookies(loginPage.headers, jar);
  await loginPage.text();

  const body = new URLSearchParams({
    csrfmiddlewaretoken: csrfToken,
    email,
    password,
  });

  const response = await fetch(loginUrl, {
    method: "POST",
    redirect: "manual",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Referer: loginUrl,
      Origin: BASE_URL,
      Cookie: cookieHeader(jar),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    body,
    cache: "no-store",
  });

  parseSetCookies(response.headers, jar);

  const location = response.headers.get("location") ?? "";
  if (response.status >= 400 || !location.includes("/planner/")) {
    throw new Error("Invalid email or password.");
  }

  return jar;
}

async function login(): Promise<PlannerCookieJar> {
  assertConfigured();
  return performLogin(EMAIL as string, PASSWORD as string);
}

/** Sign in an individual planner user and return their cookie jar. */
export async function loginPlannerUser(
  email: string,
  password: string,
): Promise<PlannerCookieJar> {
  if (!email || !password) {
    throw new Error("Email and password are required.");
  }
  return performLogin(email, password);
}

/** Validate an existing cookie jar (e.g. one imported from a browser). */
export async function validatePlannerJar(jar: PlannerCookieJar) {
  const response = await fetch(`${BASE_URL}/planner/myplans/`, {
    redirect: "manual",
    headers: {
      Cookie: cookieHeader(jar),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    cache: "no-store",
  });

  if (response.status !== 200) {
    return { valid: false as const };
  }

  // Persist any refreshed CSRF cookie issued by the dashboard view.
  parseSetCookies(response.headers, jar);

  const html = await response.text();
  if (
    /\/planner\/login\/|name=["']email["']/i.test(html) &&
    !/instructor-profile/.test(html)
  ) {
    return { valid: false as const };
  }

  const nameMatch = html.match(
    /<div[^>]*class=["'][^"']*instructor-profile[^"']*["'][\s\S]*?<h5[^>]*>([\s\S]*?)<\/h5>/i,
  );
  const name = nameMatch
    ? nameMatch[1]
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
    : undefined;

  const emailMatch = html.match(/<p>\s*([^<\s@]+@[^<]+?)\s*<\/p>/i);

  return { valid: true as const, name, email: emailMatch?.[1]?.trim() };
}

async function getSession(): Promise<PlannerCookieJar> {
  if (DEMO_SESSION_COOKIE) {
    return jarFromCookieHeader(DEMO_SESSION_COOKIE);
  }
  if (cache && cache.expiresAt > Date.now()) {
    return cache.cookies;
  }
  if (pendingLogin) {
    return pendingLogin;
  }

  pendingLogin = login()
    .then((cookies) => {
      cache = { cookies, expiresAt: Date.now() + SESSION_TTL_MS };
      return cookies;
    })
    .finally(() => {
      pendingLogin = null;
    });

  return pendingLogin;
}

function csrfFrom(jar: PlannerCookieJar) {
  return jar.get("csrftoken") ?? "";
}

export function plannerCookieHeader(jar: PlannerCookieJar) {
  return cookieHeader(jar);
}

export function plannerCsrf(jar: PlannerCookieJar) {
  return csrfFrom(jar);
}

export async function generatePublicPlan(formData: FormData, jar?: PlannerCookieJar) {
  const cookies = jar ?? (await getSession());
  const response = await fetch(`${BASE_URL}/try-planner/generate/`, {
    method: "POST",
    headers: {
      Cookie: cookieHeader(cookies),
      Referer: `${BASE_URL}/try-planner/`,
      Origin: BASE_URL,
      "X-CSRFToken": csrfFrom(cookies),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    body: formData,
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);
  return { status: response.status, payload };
}

export async function getPublicPlanStatus(taskId: string, jar?: PlannerCookieJar) {
  const cookies = jar ?? (await getSession());
  const response = await fetch(
    `${BASE_URL}/try-planner/task-status/${encodeURIComponent(taskId)}/`,
    {
      headers: {
        Cookie: cookieHeader(cookies),
        Referer: `${BASE_URL}/try-planner/`,
        "User-Agent": "TvetSchooLms-React-BFF/1.0",
      },
      cache: "no-store",
    },
  );

  const payload = await response.json().catch(() => null);
  return { status: response.status, payload };
}

export function plannerConfigured() {
  return Boolean(DEMO_SESSION_COOKIE || (EMAIL && PASSWORD));
}

export function plannerBaseUrl() {
  return BASE_URL;
}

export function plannerSharedEmail() {
  return EMAIL;
}

export async function getPlannerUpstreamContext(jar?: PlannerCookieJar | null) {
  const cookies = jar ?? (await getSession());
  return {
    baseUrl: BASE_URL,
    cookie: cookieHeader(cookies),
    csrf: csrfFrom(cookies),
    jar: cookies,
  };
}

export async function fetchPlannerDashboard(jar?: PlannerCookieJar) {
  const cookies = jar ?? (await getSession());
  const response = await fetch(`${BASE_URL}/planner/myplans/`, {
    headers: {
      Cookie: cookieHeader(cookies),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    cache: "no-store",
  });
  const html = await response.text();
  return { status: response.status, html };
}
