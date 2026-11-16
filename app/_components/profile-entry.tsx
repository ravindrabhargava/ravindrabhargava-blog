import type { ReactNode } from "react";

type ProfileEntryProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
  meta?: string[];
  status?: string;
};

export default function ProfileEntry({ eyebrow, title, children, meta = [], status }: ProfileEntryProps) {
  return <article className="profile-entry" data-reveal>
    <header><div><p className="topic-category">{eyebrow}</p><h3>{title}</h3></div>{status && <span className="status-badge">{status}</span>}</header>
    {meta.length > 0 && <ul className="entry-meta">{meta.map((item) => <li key={item}>{item}</li>)}</ul>}
    <div className="entry-copy">{children}</div>
  </article>;
}
