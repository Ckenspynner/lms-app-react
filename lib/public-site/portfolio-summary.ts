import { load } from "cheerio";

export type PortfolioSectionSummary = {
  key: string;
  label: string;
  description: string;
  customized: boolean;
  default: boolean;
  fit: boolean;
  editUrl: string;
  previewUrl: string;
};

export type PortfolioSummary = {
  authenticated: boolean;
  name: string;
  role: string;
  initials: string;
  published: boolean;
  publicUrl: string | null;
  heroTitle: string;
  heroSubtitle: string;
  profileImage: string;
  sections: PortfolioSectionSummary[];
};

const sectionConfig = [
  {
    key: "hero",
    label: "Home / Hero Section",
    match: "Hero Section",
    description: "Main profile area with title, subtitle & image",
  },
  {
    key: "about",
    label: "About Section",
    match: "About Section",
    description: "Tell your story with bio and image",
  },
  {
    key: "experience",
    label: "Experience Page",
    match: "Experience Page",
    description: "Education, skills & work experience",
  },
  {
    key: "media",
    label: "Media Gallery",
    match: "Media Gallery",
    description: "Images, videos & external links",
  },
  {
    key: "contact",
    label: "Contact & Social Links",
    match: "Contact & Social",
    description: "Email, phone, location & social media",
  },
  {
    key: "academics",
    label: "Academics Page",
    match: "Academics Page",
    description: "Courses & academic journey",
  },
];

export function parsePortfolioSummary(html: string, baseUrl: string): PortfolioSummary {
  const $ = load(html);
  const base = baseUrl.replace(/\/$/, "");
  const href = $("#viewPublicBtn").attr("href") ?? "";
  const publicUrl = href ? new URL(href, base).toString() : null;
  const publicRoot = publicUrl?.replace(/\/$/, "") ?? "";

  const sections = sectionConfig.map((section) => {
    const heading = $("h6")
      .filter((_, el) => $(el).text().includes(section.match))
      .first();
    const card = heading.closest(".card, .border, .rounded, .p-3").first();
    const text = card.length ? card.text().replace(/\s+/g, " ").trim() : "";

    const previewMap: Record<string, string> = {
      hero: "/home/",
      about: "/about/",
      experience: "/experience/",
      media: "/media/",
      contact: "/contact/",
      academics: "/courses/",
    };

    return {
      key: section.key,
      label: section.label,
      description: section.description,
      customized: /customized/i.test(text),
      default: /using default/i.test(text),
      fit: /using default/i.test(text) || /customized/i.test(text),
      editUrl: `${base}/portfolio/customize/${section.key}/`,
      previewUrl: publicRoot ? `${publicRoot}${previewMap[section.key]}` : "",
    };
  });

  function valueAfter(label: string) {
    const heading = $("h6")
      .filter((_, el) => $(el).text().trim() === label)
      .first();
    return heading.next("p, span").first().text().replace(/\s+/g, " ").trim();
  }

  return {
    authenticated: true,
    name: $(".profile-card h5").first().text().trim(),
    role: $(".profile-card p").first().text().trim(),
    initials:
      $(".profile-card .avatar").first().text().replace(/\s+/g, "").trim().slice(0, 3) ||
      "ME",
    published: /published/i.test($("#portfolioStatusLabel").text()),
    publicUrl,
    heroTitle: valueAfter("Current Hero Title"),
    heroSubtitle: valueAfter("Hero Subtitle"),
    profileImage: valueAfter("Profile Image"),
    sections,
  };
}
