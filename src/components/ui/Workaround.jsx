// A continuous line winds through the manual steps and comes out straight.
const line = [
  'M27 214 C100 213 212 210 264 126 C307 53 233 22 164 88',
  'C80 168 110 354 201 353 C310 350 370 111 306 63',
  'C253 23 146 178 161 264 C184 395 393 323 412 221',
  'C428 141 312 93 191 140 C25 206 110 344 249 290',
  'C379 239 373 29 268 108 C185 170 180 365 287 360',
  'C400 354 411 95 333 86 C246 76 88 238 244 277',
  'C391 313 455 119 342 142 C249 161 214 254 281 259',
  'C360 266 372 214 438 214 L569 214',
].join(' ');

export default function Workaround() {
  return (
    <div className="art" aria-hidden="true">
      <svg viewBox="0 0 610 420" fill="none" focusable="false">
        <defs>
          <linearGradient id="ink" x1="0" y1="0" x2="1" y2="0.55">
            <stop stopColor="var(--ink-light)" />
            <stop offset=".6" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--ink-dark)" />
          </linearGradient>
        </defs>
        <path d="M22 30h14m-7-7v14m538-7h14m-7-7v14M22 390h14m-7-7v14m538-7h14m-7-7v14" stroke="currentColor" strokeWidth="1.5" opacity=".35" />
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d={line} stroke="url(#ink)" strokeWidth="7.5" />
          <path d={line} className="highlight" strokeWidth="7.5" pathLength="1000" />
          <path d="M548 191L573 214L548 237" stroke="var(--ink-dark)" strokeWidth="7.5" />
          <circle cx="27" cy="214" r="10" fill="var(--ink-light)" />
        </g>
      </svg>
    </div>
  );
}
