import type { Metadata } from "next";

import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";

export const metadata: Metadata = { title: "Judging & Peer Review", description: "Scholarly peer review, technical judging, and evidence status for Ravindra Bhargava's professional service.", alternates: { canonical: "/judging" } };

export default function JudgingPage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Judging &amp; peer review</p><h1>Technical judgment<br /><em>in service of good work.</em></h1><p>Scholarly reviewing and technical judging are presented as distinct forms of professional service. Entries are published only when the role, organization, date, and permissible supporting evidence are available.</p></header>
    <section className="section section-tinted"><div className="container review-grid">
      <article><p className="section-label">Scholarly peer review</p><h2>Research evaluation</h2><p>Completed manuscript reviews will be listed with journal or conference, year, subject area, and verification status where confidentiality policies permit. Review content and confidential manuscripts will never be disclosed.</p><span className="status-badge">Evidence records in preparation</span></article>
      <article><p className="section-label">Hackathon &amp; awards judging</p><h2>Applied technical review</h2><p>Judging work will document the program, role, year, evaluation scope, and public source. No participant submissions, private scorecards, or unsupported award claims will be published.</p><span className="status-badge">Evidence records in preparation</span></article>
    </div></section>
    <section className="section container evidence-standard"><p className="section-label">Publication standard</p><h2>What counts as evidence here?</h2><p>Public program pages, organizer confirmations, reviewer certificates, editorial-system records, and other source material that can be shared without violating confidentiality. A listing will distinguish public verification from privately retained documentation.</p></section>
  </main><SiteFooter /></>;
}
