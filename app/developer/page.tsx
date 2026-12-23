import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ContactLinks } from "@/components/contact-links";
import { HarshPhoto } from "@/components/harsh-photo";
import { RequestDemo } from "@/components/request-demo";
import { SiteNav } from "@/components/site-nav";
import { milestones, paper, resumes } from "@/content/resume";
import { pdf } from "@/lib/documents";
import { developerProjects as projects } from "@/lib/projects";
import "./developer.css";

export const metadata: Metadata = { title: "Developer" };

const links = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#research", label: "Research" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Resume" },
];

const resume = pdf(resumes.developer);
const paperFile = pdf(paper.file);
const record = milestones.map(({ proof, ...item }) => ({
  ...item,
  proof: proof ? { label: proof.label, ...pdf(proof.file) } : undefined,
}));

/** Opens a PDF in its own tab and says how big it is. */
function FileLink({ href, label, note }: { href: string; label: string; note: string }) {
  return (
    <p className="dev-file">
      <a href={href} target="_blank" rel="noopener" className="text-link">
        {label}
      </a>{" "}
      <span className="dev-soft">({note})</span>
    </p>
  );
}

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
            <div className="dev-actions">
              <a href="#work" className="button">
                See my work
              </a>
              <a href={resume.href} download className="text-link">
                Download my resume
              </a>
            </div>
          </div>
          <div className="dev-photo">
            <HarshPhoto className="dev-photo-img" />
          </div>
        </section>

        <section id="work" className="dev-section">
          <h2>Work</h2>
          <ul className="dev-projects">
            {projects.map(({ name, about, stack, language, link, code, screenshot, highlights }) => {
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
                      {language ? (
                        <>
                          <dt>Language</dt>
                          <dd>{language}</dd>
                        </>
                      ) : null}
                      {code ? (
                        <>
                          <dt>Code</dt>
                          <dd>
                            <a href={code} className="text-link">
                              GitHub
                            </a>
                          </dd>
                        </>
                      ) : null}
                    </dl>
                  </div>
                  {highlights.length > 0 ? (
                    <ul className="dev-highlights">
                      {highlights.map((item) => (
                        <li key={item.title}>
                          <Image {...item.screenshot} alt="" sizes="(max-width: 760px) 78vw, 370px" />
                          <h4>{item.title}</h4>
                          <p>{item.about}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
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

        <section id="research" className="dev-section dev-split">
          <h2>Research</h2>
          <div className="dev-paper">
            <h3>{paper.title}</h3>
            {paper.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <dl>
              {paper.facts.map(({ label, text }) => (
                <Fragment key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </Fragment>
              ))}
            </dl>
            <FileLink {...paperFile} label="Read the paper" />
          </div>
        </section>

        <section id="about" className="dev-section dev-split dev-about">
          <h2>About me</h2>
          <div>
            <p>
              I’m a developer who is also a graphic designer. The person drawing the interface is
              the one writing the code behind it, so nothing gets lost in between.
            </p>
            <p>I work closely with cross-functional teams to keep everyone aligned.</p>
          </div>
        </section>

        <section id="resume" className="dev-section dev-split">
          <div className="dev-resume">
            <h2>Resume</h2>
            <p>The main points are here. The full story fits on one page.</p>
            <a href={resume.href} download className="button">
              Download my resume
            </a>
            <p className="dev-soft">{resume.note}</p>
          </div>
          <ul className="dev-record">
            {record.map(({ when, title, where, about, proof }) => (
              <li key={title}>
                <p className="dev-soft">{when}</p>
                <div>
                  <h3>{title}</h3>
                  <p className="dev-soft">{where}</p>
                  {about ? <p>{about}</p> : null}
                  {proof ? <FileLink {...proof} /> : null}
                </div>
              </li>
            ))}
          </ul>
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
