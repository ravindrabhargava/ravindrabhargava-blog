import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import speakingPhoto from "../../public/images/ravindra-bhargava-cncf-speaking.jpg";
import ProfileEntry from "../_components/profile-entry";
import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";
import ScrollEffects from "../scroll-effects";

export const metadata: Metadata = { title: "Speaking", description: "Conference speaking and technical session topics from Ravindra Bhargava across Kubernetes, DevSecOps, observability, and AI infrastructure.", alternates: { canonical: "/speaking" } };

const topics = ["Running AI Workloads on Kubernetes: GPUs and Scheduling", "Observability-First DevSecOps", "Secure AI Agents and Cloud Infrastructure", "Kubernetes, Platform Engineering, and Cloud-Native Automation"];

export default function SpeakingPage() {
  return <><ScrollEffects /><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Speaking</p><h1>Technical ideas,<br /><em>shared with practitioners.</em></h1><p>Conference sessions and technical talks focused on the operational realities of cloud-native platforms, secure delivery, observability, and AI infrastructure.</p></header>
    <section className="container feature-photo-section"><Image src={speakingPhoto} alt="Ravindra Bhargava speaking at the Open Observability Summit and OTel Community Day" placeholder="blur" /><p>Open Observability Summit &amp; OTel Community Day</p></section>
    <section className="section container"><p className="section-label">Delivered session</p><div className="profile-entry-list"><ProfileEntry eyebrow="CNCF lightning talk" title="OpenTelemetry and GitOps" status="Delivered" meta={["Open Observability Summit & OTel Community Day", "Observability and cloud-native operations"]}><p>A verified public speaking appearance focused on OpenTelemetry and GitOps. Event date, location, official session link, slides, and recording will be added only when a public source is available.</p></ProfileEntry></div></section>
    <section className="section section-tinted"><div className="container"><div className="section-heading split-heading"><p className="section-label">Speaking topics</p><h2>Current areas for future sessions.</h2></div><ul className="interest-grid">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul><p className="section-note">These are areas of speaking interest, not claims of accepted or delivered sessions.</p><Link className="text-link" href="/media-kit">Speaking and collaboration information →</Link></div></section>
  </main><SiteFooter /></>;
}
