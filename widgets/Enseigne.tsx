export function Enseigne({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 250 40" className={className} role="img" aria-label="TopCoteGuide">
      <g transform="translate(2 6)">
        <rect x="0" y="0" width="28" height="28" rx="6" fill="#0f1626" stroke="#2ee08a" strokeWidth="1.6" />
        <path d="M5 20l5-8 4 5 4-9 4 12" fill="none" stroke="#2ee08a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="22" cy="7" r="2.4" fill="#ffcf3f" />
      </g>
      <text x="40" y="20" fontFamily="var(--font-ibm), system-ui, sans-serif" fontSize="16" fontWeight="700" fill="#e8f2ee" letterSpacing="-0.3">
        Top<tspan fill="#2ee08a">Cote</tspan>
      </text>
      <text x="40" y="33" fontFamily="var(--font-mono-ibm), monospace" fontSize="9" fontWeight="500" letterSpacing="5" fill="#7f93a8">
        GUIDE
      </text>
    </svg>
  );
}
