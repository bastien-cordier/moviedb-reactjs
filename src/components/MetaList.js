import { Fragment } from "react";

/** Ligne de métadonnées façon générique : « 1974 / 3 h 22 / Drame ». */
export default function MetaList({ items, className = "" }) {
  const visible = items.filter(Boolean);
  if (!visible.length) return null;

  return (
    <div className={`label flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      {visible.map((item, idx) => (
        <Fragment key={idx}>
          {idx > 0 && (
            <span className="text-cream-faint" aria-hidden="true">
              /
            </span>
          )}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  );
}
