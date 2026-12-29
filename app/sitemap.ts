import type { MetadataRoute } from "next";

const SITE = "https://aditivashishtha.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE}/writing/hybrid-retrieval-eval`,
      lastModified: "2026-09-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
