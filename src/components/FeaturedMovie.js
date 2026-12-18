import React from "react";
import { Link } from "react-router-dom";
import ScoreBadge from "./ScoreBadge.js";
import MetaList from "./MetaList.js";
import { tmdbImage, getYear, formatRuntime, formatScore } from "../utils/format.js";

const today = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });

// Le hero fait au moins la hauteur de l'écran, mais garde toujours un vrai espace
// sous le header (pt-*) : sur un écran peu haut, c'est la section qui s'allonge.
const HERO_LAYOUT =
  "relative isolate flex min-h-[max(640px,92vh)] flex-col justify-end overflow-hidden px-5 pb-40 pt-36 md:px-12 md:pb-52 md:pt-48";

export default function FeaturedMovie({ movie, onShuffle, isShuffling }) {
  const genres = (movie.genres ?? []).slice(0, 2).map((g) => g.name);
  const year = getYear(movie.release_date);
  const runtime = formatRuntime(movie.runtime);
  const titleSize =
    movie.title.length > 28 ? "text-[clamp(2.75rem,5.5vw,5.75rem)]" : "text-[clamp(3.5rem,8.5vw,8.5rem)]";

  return (
    <section className={HERO_LAYOUT}>
      {movie.backdrop_path && (
        <img
          src={tmdbImage(movie.backdrop_path)}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-top motion-safe:animate-slow-zoom"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night-950 via-night-950/75 to-night-950/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night-950 via-night-950/20 to-night-950/60" />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end xl:gap-24">
        <div className="max-w-4xl">
          <p className="label motion-safe:animate-fade-up">
            <span className="text-marquee">Séance du jour</span>
            <span className="mx-3 text-cream-faint">—</span>
            {today}
          </p>

          <h1
            className={`mt-6 font-serif leading-[0.88] tracking-[-0.02em] text-cream [text-wrap:balance] motion-safe:animate-fade-up motion-safe:[animation-delay:80ms] ${titleSize}`}
          >
            {movie.title}
          </h1>

          {movie.tagline && (
            <p className="mt-5 max-w-2xl font-serif text-2xl italic text-cream-dim motion-safe:animate-fade-up motion-safe:[animation-delay:140ms] md:text-3xl">
              {movie.tagline}
            </p>
          )}

          {/* Sur petit écran, la fiche technique devient une ligne de métadonnées. */}
          <MetaList
            className="mt-6 lg:hidden"
            items={[<ScoreBadge value={movie.vote_average} />, year, runtime, genres[0]]}
          />

          {movie.overview && (
            <p className="mt-8 line-clamp-3 max-w-xl leading-relaxed text-cream-dim motion-safe:animate-fade-up motion-safe:[animation-delay:200ms] md:text-lg">
              {movie.overview}
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 motion-safe:animate-fade-up motion-safe:[animation-delay:260ms]">
            <Link to={`/${movie.id}`} className="btn-solid">
              Voir la fiche
              <span aria-hidden="true">→</span>
            </Link>
            {onShuffle && (
              <button type="button" onClick={onShuffle} disabled={isShuffling} className="btn-link">
                <span aria-hidden="true" className={`inline-block ${isShuffling ? "animate-spin" : ""}`}>
                  ↻
                </span>
                Autre séance
              </button>
            )}
          </div>
        </div>

        <dl className="hidden border-t border-cream/20 motion-safe:animate-fade-up motion-safe:[animation-delay:320ms] lg:block">
          {[
            ["Note", movie.vote_average > 0 && (
              <>
                <span className="text-marquee">★</span> {formatScore(movie.vote_average)}
                <span className="text-cream-mute"> /10</span>
              </>
            )],
            ["Année", year],
            ["Durée", runtime],
            ["Genre", genres.join(", ")],
          ]
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-6 border-b border-cream/10 py-3.5">
                <dt className="label">{label}</dt>
                <dd className="text-right font-mono text-sm text-cream">{value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </section>
  );
}

export function FeaturedMovieSkeleton() {
  return (
    <section className={`${HERO_LAYOUT} bg-night-900`}>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night-950 to-transparent" />
      <div className="animate-pulse">
        <div className="h-3 w-56 bg-night-700" />
        <div className="mt-8 h-24 w-full max-w-2xl bg-night-700" />
        <div className="mt-6 h-6 w-80 bg-night-800" />
        <div className="mt-10 h-4 w-full max-w-xl bg-night-800" />
        <div className="mt-3 h-4 w-full max-w-md bg-night-800" />
        <div className="mt-10 h-12 w-44 bg-night-700" />
      </div>
    </section>
  );
}
