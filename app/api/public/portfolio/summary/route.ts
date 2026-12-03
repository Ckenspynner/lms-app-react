import { load } from "cheerio";
import { NextResponse } from "next/server";

import {
  fetchPortfolioDashboard,
  portfolioConfigured,
} from "@/lib/public-site/portfolio-session";

export const runtime = "nodejs";

const sections = [
  { key: "hero", label: "Hero Section", match: "Hero Section" },
  { key: "about", label: "About Section", match: "About Section" },
  { key: "experience", label: "Experience", match: "Experience Page" },
  { key: "media", label: "Media Gallery", match: "Media Gallery" },
  { key: "contact", label: "Contact & Social Links", match: "Contact & Social" },
  { key: "academics", label: "Academics", match: "Academics Page" },
];

export async function GET() {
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

    const $ = load(html);
    const base = process.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://tvetschoolms.co.ke";
    const href = $("#viewPublicBtn").attr("href") ?? "";
    const publicUrl = href ? new URL(href, base).toString() : null;

    const parsedSections = sections.map((section) => {
      const heading = $("h6")
        .filter((_, el) => $(el).text().includes(section.match))
        .first();
      const card = heading.closest(".card, .border, .rounded, .p-3").first();
      const cardText = card.length ? card.text().replace(/\s+/g, " ").trim() : "";
      return {
        key: section.key,
        label: section.label,
        customized: /customized/i.test(cardText),
        default: /using default/i.test(cardText),
      };
    });

    return NextResponse.json({
      authenticated: true,
      name: $(".profile-card h5").first().text().trim(),
      role: $(".profile-card p").first().text().trim(),
      initials: $(".profile-card .avatar").first().text().trim().slice(0, 3),
      published: /published/i.test($("#portfolioStatusLabel").text()),
      publicUrl,
      sections: parsedSections,
    });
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
