"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useRef } from "react";

type Props = { src: string; className: string; tilt: number };

/** Decorative sticker that can be picked up and dropped anywhere. */
export function LooseSticker({ src, className, tilt }: Props) {
  const place = useRef({ x: 0, y: 0 });
  const grab = useRef<{ x: number; y: number } | null>(null);

  const pickUp = (e: PointerEvent<HTMLImageElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { x: e.clientX - place.current.x, y: e.clientY - place.current.y };
  };
  const move = (e: PointerEvent<HTMLImageElement>) => {
    if (!grab.current) return;
    place.current = { x: e.clientX - grab.current.x, y: e.clientY - grab.current.y };
    e.currentTarget.style.translate = `${place.current.x}px ${place.current.y}px`;
  };
  const drop = () => {
    grab.current = null;
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      draggable={false}
      className={`loose ${className}`}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      onPointerDown={pickUp}
      onPointerMove={move}
      onPointerUp={drop}
      onPointerCancel={drop}
    />
  );
}
