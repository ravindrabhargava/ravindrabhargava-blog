import Link from "next/link";

const navigation = [
  { label: "Contributions", href: "/contributions" },
  { label: "Speaking", href: "/speaking" },
  { label: "Peer Review", href: "/judging" },
  { label: "Research", href: "/research" },
  { label: "Recognition", href: "/recognition" },
  { label: "Community", href: "/community" },
  { label: "Tech Articles", href: "/tech-articles" },
  { label: "Media", href: "/media" },
  { label: "Media Kit", href: "/media-kit" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="Ravindra Bhargava, home">Ravindra Bhargava</Link>
        <nav aria-label="Primary navigation">
          {navigation.map((item) => <Link href={item.href} key={item.label}>{item.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
