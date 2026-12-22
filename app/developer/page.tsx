import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactLinks } from "@/components/contact-links";
import { HarshPhoto } from "@/components/harsh-photo";
import { RequestDemo } from "@/components/request-demo";
import { SiteNav } from "@/components/site-nav";
import { developerProjects as projects } from "@/lib/projects";
import "./developer.css";

export const metadata: Metadata = { title: "Developer" };

const links = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
];

export default function DeveloperPage() {
  return (
    <div className="dev">
      <SiteNav side="developer" links={links} />
      <main>
        <section className="dev-hero">
          <div>
            <h1>
              <span>Hi, I’m Harsh.</span> I build web apps from the database to the button.
            </h1>
            <p>I work with MongoDB, Express, React and Node.js, and I design the screens too.</p>
            <a href="#work" className="button">
              See my work
            </a>
          </div>
          <div className="dev-photo">
            <HarshPhoto className="dev-photo-img" />
          </div>
        </section>

        <section id="work" className="dev-section">
          <h2>Work</h2>
          <ul className="dev-projects">
            {projects.map(({ name, about, stack, language, link, screenshot }) => {
              const shot = screenshot ? (
                <Image {...screenshot} alt="" sizes="(max-width: 900px) 92vw, 660px" />
              ) : null;
              return (
                <li key={name}>
                  {shot && link ? (
                    <Link href={link} className="dev-shot" tabIndex={-1} aria-hidden="true">
                      {shot}
                    </Link>
                  ) : null}
                  {shot && !link ? <div className="dev-shot">{shot}</div> : null}
                  <div>
                    <h3>{link ? <Link href={link}>{name}</Link> : name}</h3>
                    <p>{about}</p>
                    <dl>
                      <dt>Stack</dt>
                      <dd>{stack.join(", ")}</dd>
                      <dt>Language</dt>
                      <dd>{language}</dd>
                    </dl>
                  </div>
                </li>
              );
            })}
          </ul>
          {projects.length < 2 ? <p className="dev-more">More projects are on their way here.</p> : null}
        </section>

        <section id="stack" className="dev-section">
          <h2>How my apps fit together</h2>
          <RequestDemo />
        </section>

        <section id="about" className="dev-section dev-about">
          <h2>About me</h2>
          <div>
            <p>
              I’m a developer who is also a graphic designer. The person drawing the interface is
              the one writing the code behind it, so nothing gets lost in between.
            </p>
            <p>I work closely with cross-functional teams to keep everyone aligned.</p>
          </div>
        </section>
      </main>
      <footer className="dev-footer">
        <h2>I’m currently available</h2>
        <p>For freelance projects, collaborations, and new opportunities.</p>
        <ContactLinks />
        <Link href="/designer" className="text-link">
          Visit my design side
        </Link>
      </footer>
    </div>
  );
}
