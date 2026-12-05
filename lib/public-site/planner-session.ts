import "server-only";

type CookieJar = Map<string, string>;

type SessionCache = {
  cookies: CookieJar;
  expiresAt: number;
};

const BASE_URL =
  process.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tvetschoolms.co.ke";
const EMAIL = process.env.PUBLIC_PLANNER_EMAIL;
const PASSWORD = process.env.PUBLIC_PLANNER_PASSWORD;
const SESSION_TTL_MS = 20 * 60 * 1000;

const DEMO_SESSION_COOKIE = process.env.PUBLIC_PLANNER_SESSION_COOKIE;

let cache: SessionCache | null = null;
let pendingLogin: Promise<CookieJar> | null = null;

function jarFromCookieHeader(value: string): CookieJar {
  const jar: CookieJar = new Map();
  for (const pair of value.split(";")) {
    const index = pair.indexOf("=");
    if (index <= 0) continue;
    jar.set(pair.slice(0, index).trim(), pair.slice(index + 1).trim());
  }
  return jar;
}

function assertConfigured() {
  if (!EMAIL || !PASSWORD) {
    throw new Error(
      "Planner service credentials are not configured. Set PUBLIC_PLANNER_EMAIL and PUBLIC_PLANNER_PASSWORD.",
    );
  }
}

function parseSetCookies(headers: Headers, jar: CookieJar) {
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

function cookieHeader(jar: CookieJar) {
  return Array.from(jar.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

async function login(): Promise<CookieJar> {
  assertConfigured();
  const jar: CookieJar = new Map();
  const loginUrl = `${BASE_URL}/planner/login/`;

  const page = await fetch(loginUrl, {
    redirect: "manual",
    headers: { "User-Agent": "TvetSchooLms-React-BFF/1.0" },
    cache: "no-store",
  });
  parseSetCookies(page.headers, jar);

  const html = await page.text();
  const tokenMatch = html.match(
    /name=["']csrfmiddlewaretoken["'][^>]*value=["']([^"']+)["']/i,
  );
  const csrfToken = tokenMatch?.[1] ?? jar.get("csrftoken");

  if (!csrfToken) {
    throw new Error("Could not obtain a CSRF token from the public planner.");
  }

  const body = new URLSearchParams({
    csrfmiddlewaretoken: csrfToken,
    email: EMAIL as string,
    password: PASSWORD as string,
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
    throw new Error(
      `Public planner login failed (status ${response.status}). Check the BFF credentials.`,
    );
  }

  return jar;
}

async function getSession(): Promise<CookieJar> {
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

function csrfFrom(jar: CookieJar) {
  return jar.get("csrftoken") ?? "";
}

export async function generatePublicPlan(formData: FormData) {
  const jar = await getSession();
  const response = await fetch(`${BASE_URL}/try-planner/generate/`, {
    method: "POST",
    headers: {
      Cookie: cookieHeader(jar),
      Referer: `${BASE_URL}/try-planner/`,
      Origin: BASE_URL,
      "X-CSRFToken": csrfFrom(jar),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    body: formData,
    cache: "no-store",
  });

  const payload = await response.json().catch(() => null);
  return { status: response.status, payload };
}

export async function getPublicPlanStatus(taskId: string) {
  const jar = await getSession();
  const response = await fetch(
    `${BASE_URL}/try-planner/task-status/${encodeURIComponent(taskId)}/`,
    {
      headers: {
        Cookie: cookieHeader(jar),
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

export async function getPlannerUpstreamContext() {
  const jar = await getSession();
  return {
    baseUrl: BASE_URL,
    cookie: cookieHeader(jar),
    csrf: csrfFrom(jar),
  };
}

export async function fetchPlannerDashboard() {
  const jar = await getSession();
  const response = await fetch(`${BASE_URL}/planner/myplans/`, {
    headers: {
      Cookie: cookieHeader(jar),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    cache: "no-store",
  });
  const html = await response.text();
  return { status: response.status, html };
}
