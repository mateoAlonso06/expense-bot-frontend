/**
 * Decorative hero motif: two stylized banknotes (a $10.000 with a Sol de Mayo and a
 * hummingbird vignette) plus a floating hummingbird. Inspired motifs, never
 * reproductions of real notes. Hidden from assistive tech; motion stops under
 * prefers-reduced-motion. The hummingbird's 46% offset comes from the design; no token.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute top-30 -right-15 w-115 opacity-55 max-[820px]:opacity-35 motion-safe:animate-float-a">
        <svg viewBox="0 0 460 210" className="h-auto w-full" fill="none">
          <defs>
            <pattern id="landing-guilloche-a" width="24" height="12" patternUnits="userSpaceOnUse">
              <path d="M0 6 Q6 0 12 6 T24 6" className="stroke-banknote-ink" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="2" y="2" width="456" height="206" rx="16" className="fill-sky stroke-banknote-ink/60" strokeWidth="2" />
          <rect x="14" y="14" width="432" height="182" rx="10" className="stroke-banknote-ink/40" strokeWidth="1.5" />
          <rect x="14" y="150" width="432" height="46" fill="url(#landing-guilloche-a)" opacity=".7" />
          <g className="stroke-banknote-ink/60" strokeWidth="1.2">
            <ellipse cx="330" cy="98" rx="86" ry="58" />
            <ellipse cx="330" cy="98" rx="74" ry="48" />
            <ellipse cx="330" cy="98" rx="62" ry="38" />
            <ellipse cx="330" cy="98" rx="50" ry="28" />
          </g>
          <g className="stroke-sun-gold" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="88" cy="74" r="20" className="fill-sun-gold/35" />
            <line x1="88" y1="40" x2="88" y2="48" />
            <line x1="88" y1="100" x2="88" y2="108" />
            <line x1="54" y1="74" x2="62" y2="74" />
            <line x1="114" y1="74" x2="122" y2="74" />
            <line x1="64" y1="50" x2="70" y2="56" />
            <line x1="106" y1="92" x2="112" y2="98" />
            <line x1="112" y1="50" x2="106" y2="56" />
            <line x1="70" y1="92" x2="64" y2="98" />
          </g>
          <text x="40" y="146" className="fill-banknote-ink font-display" fontWeight="800" fontSize="46">
            10000
          </text>
          <text x="300" y="186" className="fill-banknote-ink font-sans" fontWeight="600" fontSize="13" letterSpacing="4">
            PESOS
          </text>
        </svg>
      </div>

      <div className="absolute bottom-17.5 -left-22.5 w-105 opacity-50 max-[820px]:opacity-35 motion-safe:animate-float-b">
        <svg viewBox="0 0 420 190" className="h-auto w-full" fill="none">
          <defs>
            <pattern id="landing-guilloche-b" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="7" className="stroke-brand/40" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="2" y="2" width="416" height="186" rx="16" className="fill-brand-tint stroke-brand/40" strokeWidth="2" />
          <rect x="14" y="14" width="140" height="162" rx="10" fill="url(#landing-guilloche-b)" opacity=".8" />
          <g
            className="stroke-brand/70"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(190 30)"
          >
            <HummingbirdPaths />
            <path d="M58 62 C 40 40, 30 22, 34 4 C 50 22, 60 40, 66 58" />
            <path d="M46 74 L 30 108" />
            <circle cx="94" cy="62" r="2" className="fill-brand/70" />
          </g>
          <text x="300" y="166" className="fill-brand/60 font-display" fontWeight="800" fontSize="30">
            10000
          </text>
        </svg>
      </div>

      <div className="absolute top-27.5 left-[46%] w-30 opacity-45 motion-safe:animate-float-c">
        <svg viewBox="0 0 170 120" className="h-auto w-full" fill="none">
          <g className="stroke-banknote-ink" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <HummingbirdPaths />
          </g>
        </svg>
      </div>
    </div>
  );
}

/** Body, beak, wing and two tail feathers shared by both hummingbirds. */
function HummingbirdPaths() {
  return (
    <>
      <path d="M40 70 C 55 52, 86 50, 104 62 C 92 76, 62 84, 40 70 Z" />
      <path d="M104 62 L 158 50" />
      <path d="M64 60 C 52 30, 70 8, 100 0 C 94 24, 86 44, 76 58" />
      <path d="M40 70 L 10 92" />
      <path d="M42 72 L 18 102" />
    </>
  );
}
