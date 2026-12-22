"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import type { Work } from "@/lib/projects";

type Props = {
  items: Work[];
  className: string;
  sizes: string;
  /** Set this when the first image is shown larger than the rest. */
  coverSizes?: string;
  captions?: boolean;
  /** Start a new list after this many items. */
  perRow?: number;
};

const describe = (item: Work) => (item.about ? `${item.title}: ${item.about}` : item.title);

/** Thumbnails that open full size in a native dialog. */
export function Gallery({ items, className, sizes, coverSizes, captions = false, perRow }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : items[index];
  const size = perRow ?? items.length;
  const rows = Array.from({ length: Math.ceil(items.length / size) }, (_, r) => r * size);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));

  return (
    <>
      {rows.map((start) => (
        <ul key={start} className={className}>
          {items.slice(start, start + size).map((item, i) => (
            <li key={item.src} style={{ "--ratio": item.width / item.height } as CSSProperties}>
              <button type="button" onClick={() => open(start + i)}>
                <Image src={item.src} alt={describe(item)} width={item.width} height={item.height} sizes={start + i === 0 && coverSizes ? coverSizes : sizes} />
              </button>
              {captions ? <p>{item.title}</p> : null}
            </li>
          ))}
        </ul>
      ))}
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={current?.title}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current ? (
          <div className="viewer-body">
            <Image
              key={current.src}
              src={current.src}
              alt={describe(current)}
              width={current.width}
              height={current.height}
              loading="eager"
              sizes="(max-width: 900px) 92vw, 900px"
            />
            <p className="viewer-title">{current.title}</p>
            {current.about ? <p>{current.about}</p> : null}
            {current.tools ? <p>Made with {current.tools}</p> : null}
            <div className="viewer-bar">
              {items.length > 1 ? (
                <>
                  <button type="button" onClick={() => step(-1)}>Previous</button>
                  <button type="button" onClick={() => step(1)}>Next</button>
                </>
              ) : null}
              <button type="button" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
