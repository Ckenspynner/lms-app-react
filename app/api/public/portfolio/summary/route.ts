import { NextResponse } from "next/server";

import { parsePortfolioSummary } from "@/lib/public-site/portfolio-summary";
import {
  fetchPortfolioDashboard,
  portfolioConfigured,
} from "@/lib/public-site/portfolio-session";
import { portfolioPreviewEnabled } from "@/lib/public-site/preview";

export const runtime = "nodejs";

export async function GET() {
  if (!portfolioPreviewEnabled()) {
    return NextResponse.json(
      { error: "The public portfolio BFF is disabled in this environment." },
      { status: 503 },
    );
  }

  if (!portfolioConfigured()) {
    return NextResponse.json(
      { error: "The public portfolio BFF is not configured." },
      { status: 503 },
    );
  }

  try {
    const { status, html } = await fetchPortfolioDashboard();
    if (status !== 200) {
      return NextResponse.json(
        { error: "The public portfolio service rejected the session." },
        { status: 502 },
      );
    }

    const base =
      process.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tvetschoolms.co.ke";
    return NextResponse.json(parsePortfolioSummary(html, base));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not load the public portfolio dashboard.",
      },
      { status: 502 },
    );
  }
}
