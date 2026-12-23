/** An envelope with Harsh's resume in it. The sheet slides out as you scroll. */
export function ResumeEnvelope({ href }: { href: string }) {
  return (
    // The button beside it does the same job, so keyboards and screen readers skip this one
    <a href={href} download className="envelope" tabIndex={-1} aria-hidden="true">
      <svg viewBox="0 0 400 330">
        <path className="envelope-back" d="M34 150 200 50 366 150V300H34Z" />
        <g className="envelope-sheet">
          <rect x="66" y="30" width="268" height="272" rx="14" />
          <image href="/art/mascot.svg" x="88" y="54" width="74" height="75" />
          <path className="envelope-eyes" d="M117 114h.01M141 108.5h.01" />
          <path className="envelope-name" d="M190 80h112" />
          <path className="envelope-role" d="M188 108h78" />
          <path className="envelope-text" d="M94 156h212M94 180h212M94 204h140" />
        </g>
        <path className="envelope-front" d="M26 166 200 264 374 166V298a20 20 0 0 1-20 20H46a20 20 0 0 1-20-20Z" />
      </svg>
    </a>
  );
}
