"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const stops = [
  {
    name: "React",
    place: "In the browser",
    job: "Draws the page and reacts to every click.",
    icon: "M8 12h48a4 4 0 0 1 4 4v32a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4ZM4 23h56M11 17.5h.01M17 17.5h.01M14 32h18M14 40h28",
  },
  {
    name: "Express and Node.js",
    place: "On the server",
    job: "Checks each request and decides what happens next.",
    icon: "M10 10h44a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4ZM10 36h44a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V40a4 4 0 0 1 4-4ZM15 19h.01M22 19h.01M15 45h.01M22 45h.01M38 19h11M38 45h11",
  },
  {
    name: "MongoDB",
    place: "In the database",
    job: "Remembers everything and finds it again fast.",
    icon: "M52 14c0 5-9 8-20 8s-20-3-20-8 9-8 20-8 20 3 20 8ZM12 14v36c0 5 9 8 20 8s20-3 20-8V14M12 32c0 5 9 8 20 8s20-3 20-8",
  },
];

/** Where the request is, and what is happening there. */
const trip = [
  { at: 0, say: "You click. React sends the request." },
  { at: 1, say: "The server checks it and asks for the data." },
  { at: 2, say: "MongoDB finds the data and hands it back." },
  { at: 1, say: "The server wraps it up as a reply." },
  { at: 0, say: "React shows the result. That’s the whole trip." },
];

export function RequestDemo() {
  const [step, setStep] = useState<number | null>(null);
  const running = step !== null && step < trip.length - 1;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep((s) => (s === null ? s : s + 1)), 1300);
    return () => clearTimeout(timer);
  }, [running, step]);

  const at = step === null ? 0 : trip[step].at;

  return (
    <div className="trip">
      <ol className="trip-stops" style={{ "--at": at } as CSSProperties}>
        {stops.map((stop, i) => (
          <li key={stop.name} data-active={step !== null && at === i ? "" : undefined}>
            <span className="trip-icon">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <path d={stop.icon} />
              </svg>
            </span>
            <div>
              <h3>{stop.name}</h3>
              <p className="trip-place">{stop.place}</p>
              <p>{stop.job}</p>
            </div>
          </li>
        ))}
        <li className="trip-dot" aria-hidden="true" data-on={running ? "" : undefined} />
      </ol>
      <div className="trip-control">
        <button type="button" className="button" onClick={() => setStep(0)} disabled={running}>
          {step !== null && !running ? "Send another request" : "Send a request"}
        </button>
        <p aria-live="polite">{step === null ? "See what happens behind one click." : trip[step].say}</p>
      </div>
    </div>
  );
}
