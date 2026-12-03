import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

const routes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/quote-request", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/try-portfolio", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/try-planner", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/marketplace", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/signup", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  {
    path: "/tvet-lms-kenya",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/cbet-learning-management-system",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/online-examination-system",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/student-eportfolio-system",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/ai-learning-plan-generator",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route.path, siteConfig.url).toString(),
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
