/**
 * Decorative banknote from the auth designs (an inspired motif, never a real
 * note). Hidden from assistive tech; the float stops under prefers-reduced-motion.
 */
export function Banknote({ className }: { className?: string }) {
    return (
        <div aria-hidden="true" className={className}>
            <svg viewBox="0 0 460 210" className="h-auto w-full" fill="none">
                <rect
                    x="2"
                    y="2"
                    width="456"
                    height="206"
                    rx="16"
                    className="fill-sky stroke-banknote-ink/60"
                    strokeWidth="2"
                />
                <rect
                    x="14"
                    y="14"
                    width="432"
                    height="182"
                    rx="10"
                    className="stroke-banknote-ink/40"
                    strokeWidth="1.5"
                />
                <g className="stroke-banknote-ink/60" strokeWidth="1.2">
                    <ellipse cx="330" cy="98" rx="86" ry="58" />
                    <ellipse cx="330" cy="98" rx="66" ry="42" />
                    <ellipse cx="330" cy="98" rx="46" ry="26" />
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
                <text
                    x="40"
                    y="146"
                    className="fill-banknote-ink font-display"
                    fontWeight="800"
                    fontSize="46"
                >
                    10000
                </text>
            </svg>
        </div>
    );
}
