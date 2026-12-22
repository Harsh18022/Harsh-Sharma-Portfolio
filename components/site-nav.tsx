import Link from "next/link";
import { site } from "@/content/site";

type Props = {
  side: "developer" | "designer";
  links: { href: string; label: string }[];
};

export function SiteNav({ side, links }: Props) {
  const here = (page: Props["side"]) => (page === side ? "page" : undefined);
  return (
    <header className="nav">
      <Link href="/" className="nav-name">
        {site.name}
      </Link>
      <nav className="nav-links" aria-label="On this page">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <nav className="nav-switch" aria-label="Choose a side">
        <Link href="/developer" aria-current={here("developer")}>
          Developer
        </Link>
        <Link href="/designer" aria-current={here("designer")}>
          Designer
        </Link>
      </nav>
    </header>
  );
}
