import type { MetadataRoute } from "next";

import { getAllArticles } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles({ includeDrafts: false }).map((article) => ({
    url: `https://ravindrabhargava.dev/writing/${article.slug}`,
    lastModified: article.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: "https://ravindrabhargava.dev",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://ravindrabhargava.dev/contributions",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://ravindrabhargava.dev/judging",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ravindrabhargava.dev/tech-articles",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ravindrabhargava.dev/speaking",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ravindrabhargava.dev/research",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ravindrabhargava.dev/recognition",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ravindrabhargava.dev/community",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://ravindrabhargava.dev/media",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://ravindrabhargava.dev/media-kit",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...articles,
  ];
}
