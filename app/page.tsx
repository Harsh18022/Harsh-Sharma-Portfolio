import type { Metadata } from "next";
import Link from "next/link";
import { BouncyText } from "@/components/bouncy-text";
import { HarshPhoto } from "@/components/harsh-photo";
import "./home.css";

export const metadata: Metadata = {
  title: { absolute: "Harsh Sharma, developer and graphic designer" },
};

export default function Home() {
  return (
    <main className="home">
      <svg width="0" height="0" className="home-defs" aria-hidden="true">
        <clipPath id="wave-side" clipPathUnits="objectBoundingBox">
          <path d="M.14 0C.27 .17 .25 .33 .14 .5S.02 .83 .14 1L1 1 1 0Z" />
        </clipPath>
        <clipPath id="wave-top" clipPathUnits="objectBoundingBox">
          <path d="M0 .1C.17 .01 .33 .02 .5 .1S.83 .19 1 .1L1 1 0 1Z" />
        </clipPath>
      </svg>

      <Link href="/developer" className="home-side home-dev">
        <span className="home-title">Developer</span>
        <span className="home-note">Quiet, tidy web apps built with React and Node.js.</span>
        <span className="button">See my web work</span>
      </Link>

      <Link href="/designer" className="home-side home-design">
        <BouncyText text="Graphic designer" className="home-title" />
        <span className="home-note">Colorful social posts, posters and video.</span>
        <span className="button">See my design work</span>
      </Link>

      <header className="home-intro">
        <h1>Harsh Sharma</h1>
        <p>I build websites, and I draw what goes on them.</p>
      </header>

      <HarshPhoto className="home-photo" />
    </main>
  );
}
