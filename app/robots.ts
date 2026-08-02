import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ravindrabhargava.com/sitemap.xml",
    host: "https://ravindrabhargava.com",
  };
}
