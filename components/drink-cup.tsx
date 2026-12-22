import type { CSSProperties } from "react";

type Props = { name: string; icon: string; level: number; drink: string };

const top = 44;
const bottom = 172;

/** A takeaway cup filled to a skill level. */
export function DrinkCup({ name, icon, level, drink }: Props) {
  const surface = bottom - (level / 100) * (bottom - top);
  const clip = `cup-${name.replaceAll(" ", "-").toLowerCase()}`;
  return (
    <li className="cup">
      <div className="cup-art">
        <svg viewBox="0 0 140 180" aria-hidden="true">
          <clipPath id={clip}>
            <path d="M20 40h100l-11 122a12 12 0 0 1-12 11H43a12 12 0 0 1-12-11Z" />
          </clipPath>
          <path d="M84 36 96-6" className="cup-straw" />
          <path d="M20 40h100l-11 122a12 12 0 0 1-12 11H43a12 12 0 0 1-12-11Z" className="cup-glass" />
          <g clipPath={`url(#${clip})`}>
            <g className="cup-drink" style={{ "--fill": `${surface}px`, "--empty": `${bottom + 12}px` } as CSSProperties}>
              <path
                className="cup-wave"
                fill={drink}
                d="M-140 0q17.5-9 35 0t35 0 35 0 35 0 35 0 35 0 35 0 35 0 35 0 35 0V180H-140Z"
              />
            </g>
          </g>
          <path d="M20 40h100l-11 122a12 12 0 0 1-12 11H43a12 12 0 0 1-12-11Z" className="cup-line" />
          <rect x="12" y="27" width="116" height="15" rx="7.5" className="cup-lid" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt="" width={86} height={85} />
      </div>
      <h4>{name}</h4>
      <p>{level}% full</p>
    </li>
  );
}
