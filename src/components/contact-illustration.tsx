const ink = "#0F2E33";
const teal = "#1B6F68";
const tealLight = "#3FA597";
const ochre = "#D9822B";
const blush = "#E8B9A0";

function Starburst({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g stroke={ink} strokeWidth="1.4">
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * Math.PI) / 12;
        const dx = Math.cos(angle) * r;
        const dy = Math.sin(angle) * r;
        return <line key={i} x1={cx - dx} x2={cx + dx} y1={cy - dy} y2={cy + dy} />;
      })}
    </g>
  );
}

/** Decorative geometric "speech bubble" for the contact page hero. */
export function ContactIllustration({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 440 290"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Speech bubble outline */}
      <path
        d="M34 2H404V258L404 288L366 258H34Z"
        stroke={ink}
        strokeLinejoin="round"
        strokeWidth="1.5"
      />

      {/* Top row */}
      <circle cx="52" cy="70" fill={ochre} r="52" />
      {[20, 32, 44, 56].map((r) => (
        <path
          d={`M120 ${70 - r}A${r} ${r} 0 0 1 120 ${70 + r}`}
          key={r}
          stroke={ink}
          strokeWidth="1.4"
        />
      ))}
      <circle cx="220" cy="70" fill={blush} r="52" />
      <Starburst cx={298} cy={70} r={17} />
      <path d="M330 18H382A52 52 0 0 1 382 122H330Z" fill={teal} />

      {/* Bottom row */}
      <rect fill={ink} height="96" width="96" x="4" y="146" />
      <Starburst cx={130} cy={194} r={17} />
      <circle cx="212" cy="194" fill={ochre} r="52" />
      {[14, 26, 38, 50].map((r) => (
        <circle cx="262" cy="194" key={r} r={r} stroke={ink} strokeWidth="1.4" />
      ))}
      <path d="M380 140L436 242H324Z" fill={tealLight} />
    </svg>
  );
}

/** Small block-pattern accent used above the "Prefer email?" panel. */
export function ContactAccent({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 128 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 32L32 0V32Z" fill={ochre} />
      <path d="M32 0L64 32H32Z" fill={blush} />
      <path d="M0 64L32 32V64Z" fill={teal} />
      <path d="M32 64L64 32V64Z" fill={ochre} />
      <path d="M64 64L128 0V64Z" fill={tealLight} />
    </svg>
  );
}
