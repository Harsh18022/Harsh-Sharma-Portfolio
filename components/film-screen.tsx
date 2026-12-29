"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Film } from "@/lib/projects";

/**
 * A silent preview plays while the screen is in view. One click swaps it for
 * the whole film with sound. The film only downloads after that click.
 */
export function FilmScreen({ film }: { film: Film }) {
  const preview = useRef<HTMLVideoElement>(null);
  const full = useRef<HTMLVideoElement>(null);
  const [watching, setWatching] = useState(false);

  useEffect(() => {
    const el = preview.current;
    if (!el || watching || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      // Browsers may refuse to play, to save power for example. The cover stays then.
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      el.pause();
    };
  }, [watching]);

  // Next.js keeps the page alive after you leave it, and the sound with it
  useLayoutEffect(() => {
    const el = full.current;
    return () => el?.pause();
  }, []);

  const watch = () => {
    setWatching(true);
    // Has to start inside the click, or Safari mutes it
    full.current?.play().catch(() => {});
    full.current?.focus({ preventScroll: true });
  };

  const finish = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setWatching(false);
  };

  return (
    <div className="film-screen" data-watching={watching || undefined}>
      <video
        ref={full}
        controls={watching}
        tabIndex={watching ? 0 : -1}
        aria-hidden={!watching}
        playsInline
        preload="none"
        onEnded={finish}
        aria-label={film.title}
      >
        {film.small ? <source src={film.small} type="video/mp4" media="(max-width: 760px)" /> : null}
        <source src={film.src} type="video/mp4" />
      </video>
      <button type="button" className="film-play" onClick={watch} hidden={watching}>
        <video ref={preview} src={film.preview} poster={film.cover.src} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <span className="film-label">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
          </svg>
          <span>
            Watch the film{film.length ? <small>{film.length}, with sound</small> : null}
          </span>
        </span>
      </button>
    </div>
  );
}
