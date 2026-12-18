import { formatScore } from "../utils/format.js";

export default function ScoreBadge({ value, className = "" }) {
  if (!value) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono tabular-nums text-cream ${className}`}
      aria-label={`Note : ${formatScore(value)} sur 10`}
    >
      <span className="text-marquee" aria-hidden="true">
        ★
      </span>
      {formatScore(value)}
    </span>
  );
}
