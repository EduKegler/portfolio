import type { MetadataRoute } from "next";

// Update this date whenever the content of the home page changes.
const HOME_LAST_MODIFIED = "2026-12-31";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://eduardo.kegler.dev",
      lastModified: HOME_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
