"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Work } from "@/lib/projects";

/**
 * Pictures of one place from one camera, stacked. The slider fades from each
 * to the next. Scrolling moves it too, until the visitor takes over.
 */
export function LightDial({ views, label }: { views: Work[]; label: string }) {
  const last = views.length - 1;
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [at, setAt] = useState(0);
  const nearest = Math.round(at);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const follow = () => {
      if (touched.current || !box.current) return;
      const { top, height } = box.current.getBoundingClientRect();
      // 0 when the picture is fully on screen, 1 when its middle nears the top
      const start = Math.max(window.innerHeight - height, window.innerHeight * 0.35);
      const end = -height * 0.25;
      const part = (start - top) / (start - end);
      setAt(Math.min(1, Math.max(0, part)) * last);
    };
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    return () => window.removeEventListener("scroll", follow);
  }, [last]);

  const choose = (value: number) => {
    touched.current = true;
    setAt(Math.min(last, Math.max(0, value)));
  };

  // One press, one picture. The browser would move by a hair.
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    choose(nearest + step);
  };

  return (
    <div ref={box} className="dial" style={{ "--at": at, "--last": last } as CSSProperties}>
      <div className="dial-views">
        {views.map((view, i) => (
          <Image
            key={view.src}
            src={view.src}
            alt={i === nearest ? `${label}: ${view.title}` : ""}
            width={view.width}
            height={view.height}
            sizes="(max-width: 760px) 92vw, 60vw"
            style={{ opacity: i === 0 ? 1 : Math.min(1, Math.max(0, at - i + 1)) }}
          />
        ))}
      </div>
      <input
        type="range"
        min={0}
        max={last}
        step="any"
        value={at}
        onChange={(e) => choose(Number(e.target.value))}
        onKeyDown={onKeyDown}
        aria-label={label}
        aria-valuetext={views[nearest].title}
      />
      <div className="dial-stops">
        {views.map((view, i) => (
          <button key={view.src} type="button" onClick={() => choose(i)} aria-pressed={i === nearest}>
            {view.title}
          </button>
        ))}
      </div>
    </div>
  );
}
