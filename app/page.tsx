import Image from "next/image";
import Link from "next/link";

import { getAllArticles } from "@/lib/articles";
import cncfSpeakingPhoto from "../public/images/ravindra-bhargava-cncf-speaking.jpg";
import ScrollEffects from "./scroll-effects";

const focusAreas = [
  {
    number: "01",
    title: "Kubernetes & platform engineering",
    description:
      "Designing paved roads that help teams ship reliably across cloud-native environments.",
  },
  {
    number: "02",
    title: "DevSecOps & software supply chains",
    description:
      "Building security into delivery systems, from source and dependencies to runtime.",
  },
  {
    number: "03",
    title: "AI infrastructure & GPU platforms",
    description:
      "Building Kubernetes platforms to schedule, scale, and operate NVIDIA H100 and A100 GPU workloads.",
  },
  {
    number: "04",
    title: "Multi-cloud & infrastructure as code",
    description:
      "Applying reusable infrastructure patterns across GCP, AWS, and Azure.",
  },
  {
    number: "05",
    title: "Reliability, observability & cost",
    description:
      "Making systems easier to understand, operate, and optimize over their full lifecycle.",
  },
];

const futureWritingTopics = [
  {
    category: "Platform engineering",
    title: "Designing platforms that developers actually want to use",
    description:
      "Principles for treating internal platforms as products, with clear interfaces and sensible defaults.",
  },
  {
    category: "AI infrastructure",
    title: "Operating NVIDIA H100 and A100 workloads on Kubernetes",
    description:
      "Practical considerations for GPU scheduling, observability, capacity, reliability, and cost in shared clusters.",
  },
  {
    category: "AI automation",
    title: "Building MCP servers for practical automation",
    description:
      "Patterns for connecting AI systems to tools and data through secure, reliable MCP servers.",
  },
];

const communityItems = [
  {
    type: "Speaking",
    title: "CNCF lightning talk",
    description: "OpenTelemetry and GitOps",
  },
  {
    type: "Mentoring",
    title: "AI4ALL Ignite mentor",
    description: "Supporting the next generation of AI practitioners",
  },
  {
    type: "Community",
    title: "Technology and AI awards judge",
    description: "Reviewing and recognizing thoughtful technical work",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
    </svg>
  );
}

export default function Home() {
  const articlePreviews = getAllArticles().map((article) => ({
    category: article.category,
    title: article.title,
    description: article.description,
    href: `/writing/${article.slug}`,
    label: article.published ? "Read article" : "Draft preview",
  }));
  const writingTopics: Array<{
    category: string;
    title: string;
    description: string;
    label: string;
    href?: string;
  }> = [
    ...articlePreviews,
    ...futureWritingTopics.map((topic) => ({ ...topic, label: "Topic preview" })),
  ].slice(0, 3);

  return (
    <>
      <ScrollEffects />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="Ravindra Bhargava, home">
            Ravindra Bhargava
          </a>
          <nav aria-label="Primary navigation">
            <a href="#writing">Writing</a>
            <a href="#speaking">Speaking</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="hero container" id="top" aria-labelledby="hero-title">
          <div className="eyebrow">
            <span aria-hidden="true" />
            AI infrastructure &amp; platform engineering
          </div>
          <h1 id="hero-title">
            Building the foundations for <em>what&apos;s next.</em>
          </h1>
          <p className="hero-intro">
            I&apos;m Ravindra Bhargava, an experienced AI infrastructure and platform
            engineering leader. I build secure, scalable cloud-native platforms,
            operate NVIDIA H100 and A100 GPU workloads on Kubernetes, and create MCP
            servers and automation for modern AI systems.
          </p>
          <a className="text-link" href="#focus">
            Explore my areas of focus <ArrowIcon />
          </a>
        </section>

        <section className="section section-tinted" id="focus" aria-labelledby="focus-title">
          <div className="container">
            <div className="section-heading split-heading" data-reveal>
              <p className="section-label">Areas of focus</p>
              <h2 id="focus-title">Engineering resilient systems at scale.</h2>
            </div>
            <div className="focus-list">
              {focusAreas.map((area) => (
                <article className="focus-item" data-reveal key={area.number}>
                  <span className="item-number" aria-hidden="true">
                    {area.number}
                  </span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="writing" aria-labelledby="writing-title">
          <div className="section-heading writing-heading" data-reveal>
            <div>
              <p className="section-label">Writing</p>
              <h2 id="writing-title">Notes from the field.</h2>
            </div>
            <p>
              Future essays on the systems, practices, and tradeoffs behind AI
              infrastructure, cloud platforms, and automation.
            </p>
          </div>
          <div className="topic-grid">
            {writingTopics.map((topic) => {
              const cardContent = (
                <>
                  <p className="topic-category">{topic.category}</p>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className="coming-soon">{topic.label}</span>
                </>
              );

              return topic.href ? (
                <Link
                  className="topic-card"
                  data-reveal
                  href={topic.href}
                  key={topic.title}
                >
                  {cardContent}
                </Link>
              ) : (
                <article className="topic-card" data-reveal key={topic.title}>
                  {cardContent}
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="section section-dark"
          id="speaking"
          aria-labelledby="speaking-title"
        >
          <div className="container">
            <div className="section-heading split-heading" data-reveal>
              <p className="section-label">Speaking &amp; community</p>
              <h2 id="speaking-title">Sharing ideas. Supporting people.</h2>
            </div>
            <figure className="speaking-photo" data-reveal>
              <div className="speaking-photo-frame">
                <Image
                  src={cncfSpeakingPhoto}
                  alt="Ravindra Bhargava speaking at the Open Observability Summit and OTel Community Day"
                  sizes="(max-width: 780px) calc(100vw - 2rem), min(1160px, calc(100vw - 3rem))"
                  placeholder="blur"
                />
              </div>
              <figcaption>
                <span>From the stage</span>
                Open Observability Summit &amp; OTel Community Day
              </figcaption>
            </figure>
            <div className="community-list">
              {communityItems.map((item) => (
                <article className="community-item" data-reveal key={item.title}>
                  <p className="community-type">{item.type}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container about" id="about" aria-labelledby="about-title">
          <p className="section-label" data-reveal>About</p>
          <div className="about-copy" data-reveal>
            <h2 id="about-title">Technology should make hard things simpler.</h2>
            <div>
              <p>
                I specialize in AI infrastructure, cloud platforms, and Kubernetes,
                with hands-on experience managing NVIDIA H100 and A100 GPU workloads.
                My focus is creating technical foundations that help teams move
                quickly without compromising reliability, security, or trust.
              </p>
              <p>
                This site is where I share practical lessons about Kubernetes,
                DevSecOps, multi-cloud architecture, observability, GPU platform
                operations, MCP server development, and automation at scale.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <p>
            <span className="footer-mark">RB</span>
            Ravindra Bhargava
          </p>
          <a
            href="https://github.com/ravindrabhargava"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span className="sr-only">(opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
