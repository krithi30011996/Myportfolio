import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://kavipriya.in/sitemap.xml",
    host: "https://kavipriya.in",
  };
}
