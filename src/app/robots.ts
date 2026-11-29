import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/training-programs/syllabus"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}

export const dynamic = "force-static";
