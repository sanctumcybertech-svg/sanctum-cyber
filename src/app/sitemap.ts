import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { articles } from "@/content/articles";
import { labs } from "@/content/labs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();
  const staticRoutes = ["", "/about", "/training-programs", "/courses", "/practical-labs", "/certifications", "/resources", "/contact", "/enroll", "/privacy-policy", "/terms"];
  return [
    ...staticRoutes.map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...labs.map((l) => ({ url: `${base}/practical-labs/${l.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...articles.map((a) => ({ url: `${base}/resources/${a.slug}`, lastModified: new Date(a.publishedAt), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}

export const dynamic = "force-static";
