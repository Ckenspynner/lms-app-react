import "server-only";

type CookieJar = Map<string, string>;

const BASE_URL =
  process.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tvetschoolms.co.ke";
const EMAIL = process.env.PUBLIC_PORTFOLIO_EMAIL;
const PASSWORD = process.env.PUBLIC_PORTFOLIO_PASSWORD;
const DEMO_SESSION_COOKIE = process.env.PUBLIC_PORTFOLIO_SESSION_COOKIE;
const SESSION_TTL_MS = 20 * 60 * 1000;

let cache: { cookies: CookieJar; expiresAt: number } | null = null;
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
      jar.set(pair.slice(0, index).trim(), pair.slice(index + 1).trim());
    }
  }
}

function cookieHeader(jar: CookieJar) {
  return Array.from(jar.entries())
    .map(([name, value]) => `${name}=${value}`)
    .join("; ");
}

async function login(): Promise<CookieJar> {
  if (!EMAIL || !PASSWORD) {
    throw new Error("Portfolio BFF credentials are not configured.");
  }

  const jar: CookieJar = new Map();
  const loginUrl = `${BASE_URL}/portfolio/login/`;
  const page = await fetch(loginUrl, {
    redirect: "manual",
    headers: { "User-Agent": "TvetSchooLms-React-BFF/1.0" },
    cache: "no-store",
  });
  parseSetCookies(page.headers, jar);
  const html = await page.text();
  const token =
    html.match(/name=["']csrfmiddlewaretoken["'][^>]*value=["']([^"']+)["']/i)?.[1] ??
    jar.get("csrftoken");

  if (!token) throw new Error("Could not obtain portfolio CSRF token.");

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
    body: new URLSearchParams({
      csrfmiddlewaretoken: token,
      email: EMAIL,
      password: PASSWORD,
    }),
    cache: "no-store",
  });
  parseSetCookies(response.headers, jar);

  const location = response.headers.get("location") ?? "";
  if (response.status >= 400 || !location.includes("/portfolio/")) {
    throw new Error(`Public portfolio login failed (status ${response.status}).`);
  }
  return jar;
}

async function getSession(): Promise<CookieJar> {
  if (DEMO_SESSION_COOKIE) return jarFromCookieHeader(DEMO_SESSION_COOKIE);
  if (cache && cache.expiresAt > Date.now()) return cache.cookies;
  if (pendingLogin) return pendingLogin;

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

export function portfolioConfigured() {
  return Boolean(DEMO_SESSION_COOKIE || (EMAIL && PASSWORD));
}

export async function fetchPortfolioDashboard() {
  const jar = await getSession();
  const response = await fetch(`${BASE_URL}/portfolio/`, {
    headers: {
      Cookie: cookieHeader(jar),
      "User-Agent": "TvetSchooLms-React-BFF/1.0",
    },
    cache: "no-store",
  });
  const html = await response.text();
  return { status: response.status, html };
}
