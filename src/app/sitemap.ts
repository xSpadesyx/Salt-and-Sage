import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/recipes`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];
}
