import type { Metadata } from "next";
import Link from "next/link";

import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";

export const metadata: Metadata = { title: "Professional Media Kit", description: "Professional biography, technical expertise, interview topics, speaking links, and collaboration information for Ravindra Bhargava.", alternates: { canonical: "/media-kit" } };

const expertise = ["Cloud-native platform engineering", "Kubernetes and distributed systems", "DevSecOps and software supply chains", "Infrastructure automation", "AI infrastructure and GPU workloads", "Observability and reliability"];
const interviewTopics = ["GPU scheduling and AI workloads on Kubernetes", "Security and identity management for AI agents", "DevSecOps automation and software supply-chain security", "Cloud-native platform engineering", "Infrastructure automation and developer experience"];

export default function MediaKitPage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Media kit</p><h1>Background and topics<br /><em>for thoughtful collaboration.</em></h1><p>Verified professional context for conference organizers, editors, journalists, podcast hosts, and technical collaborators.</p></header>
    <section className="section section-tinted"><div className="container bio-grid"><article><p className="section-label">Short biography</p><p>Ravindra Bhargava is a cloud-native platform engineering and DevSecOps leader with more than 14 years of experience across enterprise software, Kubernetes, GCP, distributed systems, secure automation, and AI infrastructure. He is an IEEE Senior Member, technical speaker, reviewer, and mentor.</p></article><article><p className="section-label">Longer biography</p><p>Ravindra Bhargava builds and improves cloud-native platforms with a focus on Kubernetes, DevSecOps, infrastructure automation, and AI infrastructure. His work spans enterprise engineering, distributed systems, secure delivery, observability, and the operational challenges of modern workloads at scale. Outside his professional role, he contributes through technical speaking, scholarly peer review, hackathon participation, AI4ALL mentorship, and open-source engineering.</p></article></div></section>
    <section className="section container media-kit-grid"><article><p className="section-label">Technical expertise</p><ul className="clean-list">{expertise.map((item) => <li key={item}>{item}</li>)}</ul></article><article><p className="section-label">Suggested interview topics</p><ol className="clean-list numbered">{interviewTopics.map((item) => <li key={item}>{item}</li>)}</ol></article></section>
    <section className="section section-tinted"><div className="container media-kit-links"><p className="section-label">Selected links</p><div><Link href="/contributions">Technical contributions →</Link><Link href="/speaking">Speaking →</Link><Link href="/tech-articles">Tech articles →</Link><a href="https://github.com/ravindrabhargava" target="_blank" rel="noreferrer">GitHub profile ↗</a></div></div></section>
    <section className="section container inquiry"><p className="section-label">Speaking, media &amp; technical collaboration inquiries</p><h2>Start with the public professional profile.</h2><p>For now, inquiries can be initiated through the public GitHub profile. Private contact details are not published on this site.</p><a className="text-link" href="https://github.com/ravindrabhargava" target="_blank" rel="noreferrer">Contact through GitHub ↗</a></section>
  </main><SiteFooter /></>;
}
