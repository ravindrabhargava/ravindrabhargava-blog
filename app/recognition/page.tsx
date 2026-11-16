import type { Metadata } from "next";

import ProfileEntry from "../_components/profile-entry";
import SiteFooter from "../_components/site-footer";
import SiteHeader from "../_components/site-header";

export const metadata: Metadata = { title: "Professional Recognition", description: "Verified professional distinctions and recognition for Ravindra Bhargava.", alternates: { canonical: "/recognition" } };

export default function RecognitionPage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><main id="main-content" className="detail-main">
    <header className="detail-hero container"><p className="eyebrow"><span aria-hidden="true" />Recognition</p><h1>Professional standing,<br /><em>presented with restraint.</em></h1><p>Professional distinctions are listed by awarded status and available evidence. Memberships and pending applications are not presented as competitive honors.</p></header>
    <section className="section container profile-entry-list"><ProfileEntry eyebrow="Professional organization" title="IEEE Senior Member" status="Verified status" meta={["Institute of Electrical and Electronics Engineers", "Membership grade: Senior Member"]}><p>Senior Member is the highest IEEE professional grade for which members may apply. A public verification link will be added if an appropriate member-facing record is available.</p></ProfileEntry></section>
  </main><SiteFooter /></>;
}
