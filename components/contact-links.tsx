import type { CSSProperties } from "react";
import { site, socials } from "@/content/site";

/** Email button and social icons. Shows only what is filled in. */
export function ContactLinks() {
  const live = socials.filter((s) => s.href);
  if (!site.email && live.length === 0) return null;
  return (
    <div className="contact">
      {site.email ? (
        <a className="button" href={`mailto:${site.email}`}>
          Email me
        </a>
      ) : null}
      {live.map((s) => (
        <a key={s.name} href={s.href} className="contact-icon" aria-label={s.name}>
          <span style={{ "--icon": `url(${s.icon})` } as CSSProperties} />
        </a>
      ))}
    </div>
  );
}
