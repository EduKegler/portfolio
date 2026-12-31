import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/cv.pdf", "/cv-*.pdf"],
      },
    ],
    sitemap: "https://eduardo.kegler.dev/sitemap.xml",
  };
}
