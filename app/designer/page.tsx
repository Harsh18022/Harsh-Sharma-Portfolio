import type { Metadata } from "next";
import Link from "next/link";
import { BouncyText } from "@/components/bouncy-text";
import { ContactLinks } from "@/components/contact-links";
import { DrinkCup } from "@/components/drink-cup";
import { FilmScreen } from "@/components/film-screen";
import { Gallery } from "@/components/gallery";
import { HarshPhoto } from "@/components/harsh-photo";
import { LightDial } from "@/components/light-dial";
import { LooseSticker } from "@/components/loose-sticker";
import { Mascot } from "@/components/mascot";
import { ResumeEnvelope } from "@/components/resume-envelope";
import { SiteNav } from "@/components/site-nav";
import { SocialShow } from "@/components/social-show";
import { resumes } from "@/content/resume";
import { designSkills } from "@/content/site";
import { pdf } from "@/lib/documents";
import { designWork } from "@/lib/projects";
import "./designer.css";

export const metadata: Metadata = { title: "Graphic designer" };

const resume = pdf(resumes.designer);

export default function DesignerPage() {
  const { films, sets, posters, videos, logos, photos } = designWork;
  // A section, and its link, only exists when there is work to put in it.
  const links = [
    { href: "#film", label: "Film", show: films.length > 0 },
    { href: "#social-media", label: "Social media", show: sets.length > 0 },
    { href: "#posters", label: "Posters", show: posters.length > 0 },
    { href: "#video", label: "Video", show: videos.length > 0 },
    { href: "#logos", label: "Logos", show: logos.length > 0 },
    { href: "#photography", label: "Photography", show: photos.length > 0 },
    { href: "#resume", label: "Resume", show: true },
  ].filter((link) => link.show);

  return (
    <div className="play">
      <SiteNav side="designer" links={links} />
      <main>
        <section className="play-hero">
          <h1>
            <BouncyText text="Hello!" className="play-hello" />
            <span className="play-intro">I’m Harsh, a graphic designer who likes color.</span>
          </h1>
          <div className="play-actions">
            <a href={links[0]?.href} className="button">
              See the work
            </a>
            <a href={resume.href} download className="text-link">
              Download my resume
            </a>
          </div>
          <Mascot className="play-peek" />
          <LooseSticker src="/art/tile-ps.svg" className="loose-ps" tilt={-10} />
          <LooseSticker src="/art/tile-ai.svg" className="loose-ai" tilt={8} />
          <LooseSticker src="/art/tile-ae.svg" className="loose-ae" tilt={-6} />
          <span className="spark spark-1" aria-hidden="true" />
          <span className="spark spark-2" aria-hidden="true" />
          <span className="spark spark-3" aria-hidden="true" />
          <p className="play-hint">Go on, move the stickers.</p>
        </section>

        <section className="play-hill play-about">
          <div className="play-photo">
            <HarshPhoto sticker className="play-photo-img" />
          </div>
          <div>
            <h2>Nice to meet you</h2>
            <p>
              I specialize in branding, print, and digital solutions. I’m a creative problem solver
              with a passion for appealing designs that get a message across, and I love working
              closely with a team.
            </p>
            <h3>My tools, by the cup</h3>
            <ul className="cups">
              {designSkills.map((skill) => (
                <DrinkCup key={skill.name} {...skill} />
              ))}
            </ul>
          </div>
        </section>

        {films.length > 0 ? (
          <section id="film" className="play-hill play-film">
            {films.map((film) => (
              <article key={film.src}>
                <div className="film-title">
                  <h2>{film.title}</h2>
                  <div>
                    {film.about ? <p>{film.about}</p> : null}
                    {film.tools ? <p>Made with {film.tools}</p> : null}
                  </div>
                </div>
                <FilmScreen film={film} />
                {film.making ? (
                  <div className="film-making">
                    <div className="play-side-text">
                      <h3>{film.making.title}</h3>
                      <p>{film.making.about}</p>
                    </div>
                    <LightDial views={film.making.views} label={film.making.title} />
                  </div>
                ) : null}
              </article>
            ))}
          </section>
        ) : null}

        {sets.length > 0 ? (
          <section id="social-media" className="play-hill play-social">
            <SocialShow sets={sets} />
          </section>
        ) : null}

        {posters.length > 0 ? (
          <section id="posters" className="play-hill play-posters">
            <h2>Posters</h2>
            <div className="line-scroll">
              <Gallery items={posters} className="line" sizes="(max-width: 760px) 66vw, 26vw" captions perRow={3} />
            </div>
          </section>
        ) : null}

        {videos.length > 0 ? (
          <section id="video" className="play-hill play-video">
            <div className="play-side-text">
              <h2>Video</h2>
              <p>Best with the sound on.</p>
            </div>
            <ul>
              {videos.map((v) => (
                <li key={v.src}>
                  <video
                    controls
                    playsInline
                    preload={v.cover ? "none" : "metadata"}
                    poster={v.cover?.src}
                    style={v.cover ? { aspectRatio: `${v.cover.width} / ${v.cover.height}` } : undefined}
                    aria-label={v.title}
                  >
                    <source src={v.src} type={v.mime} />
                  </video>
                  <h3>{v.title}</h3>
                  {v.about ? <p>{v.about}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {logos.length > 0 ? (
          <section id="logos" className="play-hill play-logos">
            <h2>Logos</h2>
            <Gallery items={logos} className="logo-wall" sizes="(max-width: 760px) 42vw, 22vw" captions />
          </section>
        ) : null}

        {photos.length > 0 ? (
          <section id="photography" className="play-hill play-photos">
            <h2>Mobile photography</h2>
            {photos.map((set) => (
              <div key={set.title}>
                <div className="play-side-text">
                  <h3>{set.title}</h3>
                  {set.about ? <p>{set.about}</p> : null}
                </div>
                <Gallery items={set.posts} className="prints" sizes="(max-width: 760px) 92vw, 42vw" />
              </div>
            ))}
          </section>
        ) : null}

        <section id="resume" className="play-hill play-resume">
          <div className="play-side-text">
            <h2>My resume</h2>
            <p>One page with my design projects, tools and experience.</p>
            <a href={resume.href} download className="button">
              Download my resume
            </a>
            <p>{resume.note}</p>
          </div>
          <ResumeEnvelope href={resume.href} />
        </section>
      </main>

      <footer className="play-hill play-thanks">
        <h2>
          <BouncyText text="Thank you!" />
        </h2>
        <p>I’m currently available for freelance projects, collaborations, and new opportunities.</p>
        <ContactLinks />
        <p>
          <Link href="/developer" className="text-link">
            Visit my developer side
          </Link>
        </p>
        <Mascot className="thanks-peek" />
      </footer>
    </div>
  );
}
