import Image from "next/image";
import Link from "next/link";

import { getAllArticles } from "@/lib/articles";
import cncfSpeakingPhoto from "../public/images/ravindra-bhargava-cncf-speaking.jpg";
import SiteFooter from "./_components/site-footer";
import SiteHeader from "./_components/site-header";
import ScrollEffects from "./scroll-effects";

const focusAreas = [
  ["01", "Kubernetes & platform engineering", "Reliable paved roads for cloud-native delivery."],
  ["02", "DevSecOps & software supply chains", "Security designed into delivery systems, dependencies, and runtime."],
  ["03", "AI infrastructure", "Kubernetes platforms for scheduling and operating modern AI workloads."],
  ["04", "Distributed systems & automation", "Practical systems that make complex operations auditable and repeatable."],
];

const portfolioLinks = [
  { title: "Technical Contributions", href: "/contributions", note: "Public engineering case studies" },
  { title: "Speaking", href: "/speaking", note: "Conference talks and technical sessions" },
  { title: "Judging & Peer Review", href: "/judging", note: "Scholarly and community review" },
  { title: "Research & Publications", href: "/research", note: "Evidence-led technical inquiry" },
  { title: "Recognition", href: "/recognition", note: "Professional standing and service" },
  { title: "Community & Mentorship", href: "/community", note: "Mentoring future technologists" },
  { title: "Tech Articles", href: "/tech-articles", note: "Field notes on engineering practice" },
  { title: "Media & Interviews", href: "/media", note: "Public conversations and commentary" },
];

export default function Home() {
  const articles = getAllArticles().slice(0, 3);
  return (
    <>
      <ScrollEffects />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero profile-hero container" id="top" aria-labelledby="hero-title">
          <div className="eyebrow"><span aria-hidden="true" />Cloud-native engineering</div>
          <h1 id="hero-title">Ravindra <em>Bhargava</em></h1>
          <p className="hero-positioning">Cloud-Native Platform Engineering <span>|</span> DevSecOps <span>|</span> AI Infrastructure</p>
          <p className="hero-credentials">IEEE Senior Member <span>|</span> Engineering Leader <span>|</span> Speaker <span>|</span> Technical Mentor</p>
          <div className="hero-intro profile-intro">
            <p>I build and improve cloud-native platforms, with a focus on Kubernetes, DevSecOps, infrastructure automation, and AI infrastructure. My work spans enterprise engineering, distributed systems, secure automation, and the challenges of running modern workloads at scale.</p>
            <p>Outside my professional role, I contribute to the engineering community through technical speaking, scholarly peer review, hackathon participation, and mentoring future engineers.</p>
          </div>
          <Link className="text-link" href="/contributions">View technical contributions <span aria-hidden="true">→</span></Link>
        </section>

        <section className="section section-tinted" id="contributions" aria-labelledby="selected-title">
          <div className="container">
            <div className="section-heading split-heading" data-reveal><p className="section-label">Selected contributions</p><h2 id="selected-title">Work, documented with context.</h2></div>
            <div className="selected-grid">
              <article className="selected-card selected-card-featured" data-reveal><p className="topic-category">Automation · 2026</p><h3>AI Hackathon Operations Automation</h3><p>Registration, onboarding, and repository-provisioning automation supporting 27 recorded repository bindings across 25 teams.</p><p className="evidence-note"><strong>Evidence:</strong> local operational records; organizer-reported effort reduction is identified separately from independently verified results.</p><Link className="text-link" href="/contributions#hackathon-automation">Read the case study <span aria-hidden="true">→</span></Link></article>
              <article className="selected-card" data-reveal><p className="topic-category">DevSecOps · In progress</p><h3>Vulnerability triage automation</h3><p>Open-source work exploring clearer classification and reconciliation of JFrog Xray and Wiz findings, with COPA-related integration work still in progress.</p><Link className="text-link" href="/contributions#devsecops">See current status <span aria-hidden="true">→</span></Link></article>
            </div>
          </div>
        </section>

        <section className="section container" id="explore" aria-labelledby="explore-title">
          <div className="section-heading writing-heading" data-reveal><div><p className="section-label">Explore</p><h2 id="explore-title">A record of engineering and service.</h2></div><p>Technical work, public communication, professional recognition, and community contributions—presented with clear evidence status.</p></div>
          <div className="portfolio-grid">{portfolioLinks.map((item) => <Link className="portfolio-link" href={item.href} key={item.title} data-reveal><span>{item.title}</span><small>{item.note}</small><b aria-hidden="true">↗</b></Link>)}</div>
        </section>

        <section className="section section-tinted" id="focus" aria-labelledby="focus-title"><div className="container"><div className="section-heading split-heading" data-reveal><p className="section-label">Areas of focus</p><h2 id="focus-title">Engineering resilient systems at scale.</h2></div><div className="focus-list">{focusAreas.map(([number, title, description]) => <article className="focus-item" data-reveal key={number}><span className="item-number" aria-hidden="true">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

        <section className="section container" id="tech-articles" aria-labelledby="tech-articles-title"><div className="section-heading writing-heading" data-reveal><div><p className="section-label">Tech articles</p><h2 id="tech-articles-title">Notes from the field.</h2></div><p>Practical perspectives on cloud platforms, automation, reliability, and infrastructure engineering.</p></div><div className="topic-grid">{articles.map((article) => <Link className="topic-card" data-reveal href={`/writing/${article.slug}`} key={article.slug}><p className="topic-category">{article.category}</p><h3>{article.title}</h3><p>{article.description}</p><span className="coming-soon">{article.published ? "Read article" : "Draft preview"}</span></Link>)}</div><Link className="text-link articles-all-link" href="/tech-articles">View all tech articles <span aria-hidden="true">→</span></Link></section>

        <section className="section section-dark" id="speaking" aria-labelledby="speaking-title"><div className="container"><div className="section-heading split-heading" data-reveal><p className="section-label">Speaking</p><h2 id="speaking-title">Sharing ideas in public.</h2></div><figure className="speaking-photo" data-reveal><div className="speaking-photo-frame"><Image src={cncfSpeakingPhoto} alt="Ravindra Bhargava speaking at the Open Observability Summit and OTel Community Day" sizes="(max-width: 780px) calc(100vw - 2rem), min(1160px, calc(100vw - 3rem))" placeholder="blur" /></div><figcaption><span>From the stage</span>Open Observability Summit &amp; OTel Community Day</figcaption></figure></div></section>

        <section className="section container profile-sections" id="about" aria-label="Professional profile">
          <article id="research" data-reveal><p className="section-label">Research &amp; publications</p><h2>Evidence before claims.</h2><p>Current work examines reliable, auditable automation for community hackathon operations. Public outputs will be added as their status and supporting evidence are ready.</p></article>
          <article id="recognition" data-reveal><p className="section-label">Recognition</p><h2>Professional standing.</h2><p>IEEE Senior Member and engineering leader with more than 14 years of experience across enterprise software, cloud-native infrastructure, and secure delivery.</p></article>
          <article id="community" data-reveal><p className="section-label">Community &amp; mentorship</p><h2>Supporting future engineers.</h2><p>Technical mentorship includes AI4ALL participation, hackathon mentoring and judging, and practical guidance for emerging technologists.</p></article>
          <article id="media" data-reveal><p className="section-label">Media &amp; interviews</p><h2>Public conversations.</h2><p>Verified interviews and media appearances will be collected here with direct source links.</p></article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
