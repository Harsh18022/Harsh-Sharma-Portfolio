"use client";

import { useEffect, useRef } from "react";

const eyes = [
  { x: 61, y: 126, rx: 14.6, ry: 9.4, tilt: 9 },
  { x: 111.6, y: 114.4, rx: 14.2, ry: 9.6, tilt: -28 },
];

/** Harsh's cartoon character. The eyes follow the pointer. */
export function Mascot({ className = "" }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pupils = el.querySelectorAll<SVGGElement>(".mascot-pupil");
    let frame = 0;
    const look = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height * 0.75);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / 240) / distance;
        for (const pupil of pupils) {
          pupil.style.translate = `${dx * reach * 6}px ${dy * reach * 2.6}px`;
        }
      });
    };
    addEventListener("pointermove", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", look);
    };
  }, []);

  return (
    <span className={`mascot ${className}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/art/mascot.svg" alt="" width={156} height={158} />
      <svg ref={svg} viewBox="0 0 156 158">
        {eyes.map((eye) => (
          <g key={eye.x} className="mascot-eye">
            <ellipse cx={eye.x} cy={eye.y} rx={eye.rx} ry={eye.ry} transform={`rotate(${eye.tilt} ${eye.x} ${eye.y})`} />
            <g className="mascot-pupil">
              <circle cx={eye.x} cy={eye.y} r={6.4} />
              <circle cx={eye.x + 2} cy={eye.y - 2.4} r={1.9} />
            </g>
          </g>
        ))}
      </svg>
    </span>
  );
}
