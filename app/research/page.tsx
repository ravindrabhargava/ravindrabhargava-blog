import type { Metadata } from "next";
import Link from "next/link";

import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";

export const metadata: Metadata = { title: "Research & Publications", description: "Research interests and verified technical publications by Ravindra Bhargava in cloud-native computing, AI infrastructure, and secure software delivery.", alternates: { canonical: "/research" } };

const interests = ["Cloud-native computing", "Kubernetes resource scheduling", "GPU infrastructure", "Secure AI agents", "DevSecOps and software supply-chain security", "Distributed systems", "AI infrastructure observability"];

export default function ResearchPage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Research &amp; publications</p><h1>Questions grounded<br /><em>in engineering practice.</em></h1><p>Research interests connect cloud-native systems, secure automation, and the infrastructure required to operate modern AI workloads reliably.</p></header>
    <section className="section section-tinted"><div className="container"><div className="section-heading split-heading"><p className="section-label">Research interests</p><h2>Systems, infrastructure, and security.</h2></div><ul className="interest-grid">{interests.map((interest) => <li key={interest}>{interest}</li>)}</ul></div></section>
    <section className="section container empty-state"><p className="section-label">Peer-reviewed publications</p><h2>Verified records only.</h2><p>No scholarly publication is listed until its title, venue, status, and public source can be verified. Technical writing remains available separately and is not represented as peer-reviewed scholarship.</p><Link className="text-link" href="/tech-articles">Read technical articles →</Link></section>
    <section className="section container profile-links"><p className="section-label">Academic profiles</p><h2>Public profiles will be linked here.</h2><p>ORCID, Google Scholar, and IEEE Xplore links will be added when their exact public profile URLs are verified.</p></section>
  </main><SiteFooter /></>;
}
