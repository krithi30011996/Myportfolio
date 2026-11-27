import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://kavipriya.in",
      lastModified: new Date("2026-11-27"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
