import type { Metadata } from "next";

import ProfileEntry from "../_components/profile-entry";
import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";

export const metadata: Metadata = { title: "Community & Mentorship", description: "AI4ALL mentorship, hackathon mentoring, and professional engineering mentorship by Ravindra Bhargava.", alternates: { canonical: "/community" } };

export default function CommunityPage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Community &amp; mentorship</p><h1>Helping future engineers<br /><em>develop sound judgment.</em></h1><p>Mentorship centered on technical problem-solving, project development, cloud engineering, and the practical skills required to turn an idea into responsible engineering work.</p></header>
    <section className="section container profile-entry-list">
      <ProfileEntry eyebrow="Student mentorship" title="AI4ALL Mentorship" status="Three seasons" meta={["AI project development", "Technical problem-solving"]}><p>Supported students across three seasons as they developed AI projects, worked through technical decisions, and strengthened their approach to project execution. Student identities and private project details are intentionally excluded.</p></ProfileEntry>
      <ProfileEntry eyebrow="Community engineering" title="Hackathon Mentoring & Participation" meta={["Technical mentorship", "AI hackathon operations", "Engineering community involvement"]}><p>Contributed technical guidance and practical engineering support to hackathon participants and organizers, including automation work documented in the technical contributions case study.</p></ProfileEntry>
      <ProfileEntry eyebrow="Professional development" title="Engineering Mentorship" meta={["Cloud engineering", "DevOps and Kubernetes", "AI infrastructure", "Career guidance"]}><p>Provides practical mentorship on platform engineering, infrastructure automation, delivery systems, technical growth, and navigating engineering careers.</p></ProfileEntry>
    </section>
  </main><SiteFooter /></>;
}
