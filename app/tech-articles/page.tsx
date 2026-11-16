import type { Metadata } from "next";
import Link from "next/link";

import { getAllArticles } from "@/lib/articles";
import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";
import ScrollEffects from "../scroll-effects";

export const metadata: Metadata = {
  title: "Tech Articles",
  description: "Technical articles by Ravindra Bhargava on cloud-native platforms, Kubernetes, DevSecOps, observability, automation, and AI infrastructure.",
  alternates: { canonical: "/tech-articles" },
};

export default function TechArticlesPage() {
  const articles = getAllArticles();
  return <><ScrollEffects /><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Tech articles</p><h1>Practical notes from<br /><em>engineering in the field.</em></h1><p>Long-form technical writing on cloud-native platforms, Kubernetes, DevSecOps, observability, infrastructure automation, and AI systems.</p></header>
    <section className="container article-index" aria-labelledby="article-list-title">
      <div className="article-index-heading"><p className="section-label">Published articles</p><h2 id="article-list-title">Technical writing</h2></div>
      <div className="article-index-list">{articles.map((article) => <Link className="article-index-item" href={`/writing/${article.slug}`} key={article.slug} data-reveal><div><p className="topic-category">{article.category} · {article.date}</p><h3>{article.title}</h3><p>{article.description}</p></div><span aria-hidden="true">↗</span></Link>)}</div>
    </section>
  </main><SiteFooter /></>;
}
