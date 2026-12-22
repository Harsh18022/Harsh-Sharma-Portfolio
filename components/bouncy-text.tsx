import type { CSSProperties } from "react";

const inks = ["var(--coral)", "var(--blueberry)", "var(--leaf)", "var(--tangerine)", "var(--grape)", "var(--rose)"];

/** Sticker-style lettering. Letters pop in one by one and hop when touched. */
export function BouncyText({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  // Position of each word's first letter in the whole phrase.
  const starts = words.map((_, w) => words.slice(0, w).join("").length);
  return (
    <span className={`bouncy ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={w} className="bouncy-word" aria-hidden="true">
          {[...word].map((letter, l) => {
            const i = starts[w] + l;
            return (
              <span
                key={l}
                className="bouncy-letter"
                style={{ "--i": i, color: inks[i % inks.length] } as CSSProperties}
              >
                {letter}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
