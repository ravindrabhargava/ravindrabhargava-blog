import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

const articlesDirectory = path.join(process.cwd(), "content", "articles");

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  published: boolean;
  content: string;
  readingTime: number;
};

type ArticleOptions = {
  includeDrafts?: boolean;
};

function readArticle(filename: string): Article {
  const slug = filename.replace(/\.md$/, "");
  const source = fs.readFileSync(path.join(articlesDirectory, filename), "utf8");
  const { data, content } = matter(source);

  const requiredFields = ["title", "description", "date", "category"] as const;
  for (const field of requiredFields) {
    if (typeof data[field] !== "string" || !data[field]) {
      throw new Error(`Article "${slug}" is missing a valid ${field}.`);
    }
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    category: data.category,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    published: data.published === true,
    content,
    readingTime: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 220)),
  };
}

export function getAllArticles(options: ArticleOptions = {}): Article[] {
  const includeDrafts = options.includeDrafts ?? process.env.NODE_ENV === "development";

  if (!fs.existsSync(articlesDirectory)) {
    return [];
  }

  return fs
    .readdirSync(articlesDirectory)
    .filter((filename) => filename.endsWith(".md") && !filename.startsWith("_"))
    .map(readArticle)
    .filter((article) => includeDrafts || article.published)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(
  slug: string,
  options: ArticleOptions = {},
): Article | undefined {
  return getAllArticles(options).find((article) => article.slug === slug);
}
