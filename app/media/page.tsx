import type { Metadata } from "next";
import Link from "next/link";

import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";

export const metadata: Metadata = { title: "Media & Interviews", description: "Media appearances, interviews, podcasts, and expert commentary from Ravindra Bhargava, listed when publicly verifiable.", alternates: { canonical: "/media" } };

export default function MediaPage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Media &amp; interviews</p><h1>Clear technical context<br /><em>for public conversations.</em></h1><p>This page distinguishes independent reporting, published interviews, podcast appearances, and expert commentary. Only appearances with a verifiable public source are listed.</p></header>
    <section className="section section-tinted"><div className="container empty-state"><p className="section-label">Verified appearances</p><h2>No entries published yet.</h2><p>Media coverage will be added with the publication, title, journalist or host, publication date, factual description, and original source link. Paid promotion will not be represented as independent journalism.</p><Link className="text-link" href="/media-kit">View media kit and inquiry topics →</Link></div></section>
  </main><SiteFooter /></>;
}
