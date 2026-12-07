/**
 * The VersaLabs credit: the studio's mark (brand kit brand-2026-12) and "Built by VersaLabs", linked to the studio.
 * The mark takes the text colour, with the kit's three tones as opacities, so it reads on light and dark footers.
 */
const POLYGONS = [
  { points: "14,18 36,18 50,43.67 50,84", opacity: 0.6 },
  { points: "64,18 86,18 50,84 50,43.67", opacity: 1 },
  { points: "50,43.67 57,30.84 50,59.67", opacity: 0.3 },
] as const;

export function VersaLabsCredit({
  partner,
  className = "inline-flex items-center gap-1.5 text-xs opacity-70 transition-opacity hover:opacity-100",
}: {
  partner?: string;
  className?: string;
}) {
  return (
    <a href="https://versalabs-studio.com" target="_blank" rel="noopener" className={className}>
      <svg viewBox="14 18 72 66" width="14" height="13" aria-hidden="true" fill="currentColor">
        {POLYGONS.map((p) => (
          <polygon key={p.points} points={p.points} opacity={p.opacity} />
        ))}
      </svg>
      <span>Built by VersaLabs{partner ? `, in partnership with ${partner}` : ""}</span>
    </a>
  );
}
