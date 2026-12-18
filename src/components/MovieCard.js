import React from "react";
import { Link } from "react-router-dom";
import ScoreBadge from "./ScoreBadge.js";
import { tmdbImage, getYear } from "../utils/format.js";

const CARD_WIDTH = "w-36 sm:w-40 md:w-44 lg:w-48";

export default function MovieCard({ item }) {
  // Les tendances mélangent films et séries : les séries ont `name` / `first_air_date`.
  const title = item.title || item.name;
  const year = getYear(item.release_date || item.first_air_date);
  const isTv = item.media_type === "tv";
  const poster = tmdbImage(item.poster_path, "w342");

  return (
    <Link
      to={isTv ? `/${item.id}?type=tv` : `/${item.id}`}
      title={title}
      className={`group/card block ${CARD_WIDTH} focus-visible:outline-none`}
    >
      {/* Au survol, le cadre se détache de l'affiche comme un passe-partout. */}
      <div className="relative aspect-[2/3] bg-night-800 outline outline-1 outline-offset-0 outline-cream/10 transition-all duration-300 ease-out group-hover/card:outline-offset-[5px] group-hover/card:outline-marquee group-focus-visible/card:outline-offset-[5px] group-focus-visible/card:outline-marquee">
        <div className="h-full w-full overflow-hidden">
          {poster ? (
            <img
              src={poster}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center p-4 text-center font-serif text-xl text-cream-mute">{title}</div>
          )}
        </div>

        {item.vote_average > 0 && (
          <span className="absolute left-0 top-0 bg-night-950/85 px-2 py-1 text-[11px] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 group-focus-visible/card:opacity-100">
            <ScoreBadge value={item.vote_average} />
          </span>
        )}
      </div>

      <div className="mt-4 pr-2">
        <p className="truncate text-sm font-medium text-cream-dim transition-colors group-hover/card:text-cream">{title}</p>
        <p className="label mt-1 !text-[10px]">
          {year}
          {isTv && <span className="text-marquee"> · Série</span>}
        </p>
      </div>
    </Link>
  );
}

export function MovieCardSkeleton() {
  return (
    <div className={`${CARD_WIDTH} shrink-0 animate-pulse`}>
      <div className="aspect-[2/3] bg-night-800" />
      <div className="mt-4 h-3 w-3/4 bg-night-800" />
      <div className="mt-2 h-2 w-1/4 bg-night-800" />
    </div>
  );
}
