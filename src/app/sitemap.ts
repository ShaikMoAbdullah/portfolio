import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/site";

const baseUrl = "https://shaikmoabdullah.com";

// Bump when content changes. A fixed date gives crawlers a real signal instead of "changed on every build".
const lastUpdated = new Date("2026-12-13");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: lastUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudies.map((study) => ({
      url: `${baseUrl}/work/${study.slug}`,
      lastModified: lastUpdated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
