"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { Gallery } from "@/components/gallery";
import type { PostSet } from "@/lib/projects";

/** Timeline units. One unit is how long a set takes to leave while the next arrives. */
const HOLD = 0.4;
const STEP = 1 + HOLD;
/** Screens of scrolling per unit. */
const PACE = 0.9;

/** Seven slides fill a grid when the first one is a big cover: 5 columns, 3 rows. */
const isStory = (set: PostSet) => set.posts.length === 7;

/** Width divided by height of the whole grid, so CSS can fit it to the screen. */
function gridShape(set: PostSet) {
  const post = set.posts[0].width / set.posts[0].height;
  return isStory(set) ? (5 * post) / 3 : (3 * post) / Math.ceil(set.posts.length / 3);
}

/**
 * The heading stays put while you scroll. Each set of posts leaves on the left
 * as the next comes in from the right, and its text rises into the same spot.
 * Without JavaScript, with reduced motion or on a very short screen, the sets
 * are simply listed one below the other.
 */
export function SocialShow({ sets }: { sets: PostSet[] }) {
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el || sets.length < 2) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference) and (min-height: 480px)", () => {
      el.classList.add("show-live");
      const groups = gsap.utils.toArray<HTMLElement>(".play-set", el);
      const frames = gsap.utils.toArray<HTMLElement>(".show-frame", el);
      const posts = gsap.utils.toArray<HTMLElement>(".show-posts", el);
      const masks = gsap.utils.toArray<HTMLElement>(".show-text", el);
      const texts = gsap.utils.toArray<HTMLElement>(".show-text > div", el);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          pin: true,
          start: "top top",
          end: () => `+=${window.innerHeight * PACE * tl.duration()}`,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
      for (let i = 1; i < groups.length; i++) {
        const at = HOLD + (i - 1) * STEP;
        const last = i - 1;
        tl.fromTo(posts[last], { x: 0, rotate: 0 }, { x: () => -frames[last].offsetWidth, rotate: -3, duration: 1, immediateRender: false }, at)
          .fromTo(posts[i], { x: () => frames[i].offsetWidth, rotate: 3 }, { x: 0, rotate: 0, duration: 1 }, at)
          .fromTo(texts[last], { y: 0 }, { y: () => -masks[last].offsetHeight, duration: 0.45, immediateRender: false }, at + 0.1)
          .fromTo(texts[i], { y: () => masks[i].offsetHeight }, { y: 0, duration: 0.45 }, at + 0.5);
      }
      tl.to({}, { duration: HOLD });

      // Tabbing to a post that is still off screen scrolls to it
      const showFocused = (e: FocusEvent) => {
        const trigger = tl.scrollTrigger;
        const i = groups.findIndex((group) => group.contains(e.target as Node));
        const now = Math.round(Math.max(0, (trigger?.progress ?? 0) * tl.duration() - HOLD) / STEP);
        if (!trigger || i < 0 || i === now) return;
        const time = i === 0 ? 0 : i * STEP + HOLD / 2;
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * (time / tl.duration()) });
      };
      el.addEventListener("focusin", showFocused);

      return () => {
        el.removeEventListener("focusin", showFocused);
        el.classList.remove("show-live");
      };
    });

    // The page above changes height when its fonts arrive
    let mounted = true;
    document.fonts.ready.then(() => mounted && ScrollTrigger.refresh());
    return () => {
      mounted = false;
      mm.revert();
    };
  }, [sets.length]);

  return (
    <div ref={stage} className="show">
      <h2>Social media</h2>
      {sets.map((set) => (
        <div key={set.title} className="play-set">
          <div className="show-text play-side-text">
            <div>
              <h3>{set.title}</h3>
              {set.about ? <p>{set.about}</p> : null}
              {set.tools ? <p>Made with {set.tools}</p> : null}
            </div>
          </div>
          <div className="show-frame">
            <div className="show-posts" style={{ "--shape": gridShape(set) } as CSSProperties}>
              <Gallery
                items={set.posts}
                className={isStory(set) ? "tiles tiles-story" : "tiles"}
                sizes={isStory(set) ? "(max-width: 760px) 18vw, 11vw" : "(max-width: 900px) 30vw, 20vw"}
                coverSizes={isStory(set) ? "(max-width: 760px) 58vw, 32vw" : undefined}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
