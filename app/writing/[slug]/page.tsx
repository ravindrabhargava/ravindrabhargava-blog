import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { getAllArticles, getArticleBySlug } from "@/lib/articles";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

const includeDrafts = process.env.NODE_ENV === "development";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles({ includeDrafts }).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug, { includeDrafts });

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.description,
    alternates: article.published ? { canonical: `/writing/${article.slug}` } : undefined,
    robots: article.published ? undefined : { index: false, follow: false },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `/writing/${article.slug}`,
      publishedTime: article.date,
      tags: article.tags,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug, { includeDrafts });

  if (!article) {
    notFound();
  }

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${article.date}T00:00:00Z`));
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: {
      "@type": "Person",
      name: "Ravindra Bhargava",
      url: "https://ravindrabhargava.dev",
    },
    mainEntityOfPage: `https://ravindrabhargava.dev/writing/${article.slug}`,
  };

  return (
    <>
      <header className="site-header article-site-header">
        <div className="container header-inner">
          <Link className="wordmark" href="/" aria-label="Ravindra Bhargava, home">
            Ravindra Bhargava
          </Link>
          <nav aria-label="Article navigation">
            <Link href="/tech-articles">Tech Articles</Link>
            <Link href="/#about">About</Link>
          </nav>
        </div>
      </header>

      <main className="article-main">
        <article className="article-shell">
          <header className="article-header">
            <Link className="article-back-link" href="/tech-articles">
              ← Back to tech articles
            </Link>
            <p className="article-category">{article.category}</p>
            {!article.published && <p className="draft-banner">Local draft preview</p>}
            <h1>{article.title}</h1>
            <p className="article-description">{article.description}</p>
            <div className="article-meta">
              <span>{formattedDate}</span>
              <span>{article.readingTime} min read</span>
              <span>Ravindra Bhargava</span>
            </div>
          </header>

          <div className="article-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.content}</ReactMarkdown>
          </div>

          <footer className="article-footer">
            <p>Written by Ravindra Bhargava.</p>
            <Link className="text-link" href="/tech-articles">
              More tech articles
            </Link>
          </footer>
        </article>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
    </>
  );
}
