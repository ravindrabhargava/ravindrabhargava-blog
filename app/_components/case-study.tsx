import type { ReactNode } from "react";

type CaseStudyProps = {
  id: string; title: string; year: string; status: string;
  problem: ReactNode; contribution: ReactNode; technologies: string[];
  approach: ReactNode; impact: ReactNode; recognition: ReactNode;
  links?: Array<{ label: string; href: string }>;
};

export default function CaseStudy({ id, title, year, status, problem, contribution, technologies, approach, impact, recognition, links = [] }: CaseStudyProps) {
  return <article className="case-study" id={id} data-reveal>
    <header className="case-study-header"><div><p className="topic-category">{year}</p><h2>{title}</h2></div><span className="status-badge">{status}</span></header>
    <dl className="case-study-grid">
      <div><dt>Engineering challenge</dt><dd>{problem}</dd></div>
      <div><dt>Individual contribution</dt><dd>{contribution}</dd></div>
      <div><dt>Technologies</dt><dd><ul className="tag-list">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></dd></div>
      <div><dt>Architecture &amp; approach</dt><dd>{approach}</dd></div>
      <div><dt>Measured impact</dt><dd>{impact}</dd></div>
      <div><dt>Adoption or recognition</dt><dd>{recognition}</dd></div>
    </dl>
    {links.length > 0 && <div className="evidence-links"><span>Supporting public links</span>{links.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.href}>{link.label} ↗</a>)}</div>}
  </article>;
}
