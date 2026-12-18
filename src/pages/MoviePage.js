import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";

import ApiMovie from "../ApiMovie.js";
import {
  tmdbImage,
  getYear,
  formatRuntime,
  formatLongDate,
  formatMoney,
  formatCount,
  formatLanguage,
  formatScore,
} from "../utils/format.js";

const STATUS_LABELS = {
  Released: "Sorti",
  "Post Production": "Post-production",
  "In Production": "En production",
  Planned: "Annoncé",
  Rumored: "Rumeur",
  Canceled: "Annulé",
  "Returning Series": "En cours",
  Ended: "Terminée",
  Pilot: "Pilote",
};

function SectionLabel({ children }) {
  return (
    <h2 className="label flex items-center gap-4">
      {children}
      <span className="h-px flex-1 bg-cream/10" aria-hidden="true" />
    </h2>
  );
}

export default function MoviePage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") === "tv" ? "tv" : "movie";
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    ApiMovie.getyMovieInfo(id, type)
      .then((data) => {
        if (cancelled) return;
        setMovie(data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error(error);
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [id, type]);

  // Retour arrière dans l'app si possible, sinon vers l'accueil (arrivée directe sur la fiche).
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

  if (status === "loading") return <MoviePageSkeleton />;
  if (status === "error" || !movie?.id) return <MovieNotFound />;

  const isTv = type === "tv";
  const title = movie.title || movie.name;
  const originalTitle = movie.original_title || movie.original_name;
  const date = movie.release_date || movie.first_air_date;
  const runtime = movie.runtime || movie.episode_run_time?.[0];
  const genres = (movie.genres ?? []).map((g) => g.name);
  const companies = movie.production_companies ?? [];

  const details = [
    [isTv ? "Première diffusion" : "Sortie", formatLongDate(date)],
    ["Durée", formatRuntime(runtime)],
    isTv && ["Saisons", movie.number_of_seasons],
    isTv && ["Épisodes", movie.number_of_episodes],
    ["Langue originale", formatLanguage(movie.original_language)],
    ["Statut", STATUS_LABELS[movie.status] ?? movie.status],
    ["Budget", formatMoney(movie.budget)],
    ["Recettes", formatMoney(movie.revenue)],
  ].filter((entry) => entry && entry[1]);

  const titleSize = title.length > 28 ? "text-[clamp(2.75rem,5vw,4.75rem)]" : "text-[clamp(3.25rem,7vw,6.75rem)]";

  return (
    <main className="relative isolate min-h-screen overflow-hidden">
      {/* Fond : backdrop estompé qui se fond dans la page */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[75vh]">
        {movie.backdrop_path && (
          <img
            src={tmdbImage(movie.backdrop_path)}
            alt=""
            className="h-full w-full object-cover object-top opacity-40 motion-safe:animate-fade-in"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/70 to-night-950/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/90 via-night-950/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-28 pt-28 md:px-12 md:pt-36">
        <button
          type="button"
          onClick={goBack}
          className="btn group text-cream-mute hover:text-cream"
        >
          <span aria-hidden="true" className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Retour
        </button>

        <div className="mt-12 grid gap-12 md:grid-cols-[16rem_1fr] lg:grid-cols-[19rem_1fr] lg:gap-20">
          {/* Colonne gauche : affiche encadrée + note */}
          <aside className="flex items-end gap-8 motion-safe:animate-fade-up md:block">
            {movie.poster_path ? (
              <img
                src={tmdbImage(movie.poster_path, "w500")}
                alt={`Affiche de ${title}`}
                className="w-36 shrink-0 shadow-2xl shadow-black/60 outline outline-1 outline-offset-[6px] outline-cream/20 sm:w-44 md:w-full"
              />
            ) : (
              <div className="grid aspect-[2/3] w-36 shrink-0 place-items-center bg-night-800 p-6 text-center font-serif text-2xl text-cream-mute sm:w-44 md:w-full">
                {title}
              </div>
            )}

            {movie.vote_average > 0 && (
              <div className="md:mt-10">
                <p className="label">Note du public</p>
                <p className="mt-2 flex items-baseline gap-2">
                  <span className="font-serif text-7xl leading-none text-cream">{formatScore(movie.vote_average)}</span>
                  <span className="font-mono text-sm text-cream-mute">/10</span>
                </p>
                <p className="label mt-2 !text-[10px]">
                  <span className="text-marquee">★</span> {formatCount(movie.vote_count)} votes
                </p>
              </div>
            )}
          </aside>

          {/* Colonne droite : infos */}
          <div className="min-w-0 motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]">
            {genres.length > 0 && (
              <p className="label text-marquee">{genres.join(" / ")}</p>
            )}

            <h1 className={`mt-5 font-serif leading-[0.9] tracking-[-0.02em] text-cream [text-wrap:balance] ${titleSize}`}>
              {title}
            </h1>

            <div className="label mt-5 flex flex-wrap gap-x-3 gap-y-1">
              {[getYear(date), formatRuntime(runtime), isTv && "Série"]
                .filter(Boolean)
                .map((item, idx) => (
                  <span key={idx}>
                    {idx > 0 && <span className="mr-3 text-cream-faint">/</span>}
                    {item}
                  </span>
                ))}
              {originalTitle && originalTitle !== title && (
                <span>
                  <span className="mr-3 text-cream-faint">/</span>
                  Titre original : <span className="normal-case tracking-normal text-cream-dim">{originalTitle}</span>
                </span>
              )}
            </div>

            {movie.tagline && (
              <p className="mt-8 font-serif text-2xl italic text-cream-dim md:text-3xl">« {movie.tagline} »</p>
            )}

            {movie.overview && (
              <section className="mt-14">
                <SectionLabel>Synopsis</SectionLabel>
                {/* Lettrine, comme dans un programme imprimé. */}
                <p className="mt-6 max-w-prose text-base leading-relaxed text-cream-dim first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[4.25rem] first-letter:leading-[0.75] first-letter:text-marquee md:text-lg">
                  {movie.overview}
                </p>
              </section>
            )}

            {details.length > 0 && (
              <section className="mt-14">
                <SectionLabel>Fiche technique</SectionLabel>
                <dl className="mt-6 grid gap-x-12 gap-y-4 sm:grid-cols-2">
                  {details.map(([label, value]) => (
                    <div key={label} className="flex items-baseline gap-3">
                      <dt className="label shrink-0">{label}</dt>
                      <span className="min-w-[1.5rem] flex-1 border-b border-dotted border-cream/25" aria-hidden="true" />
                      <dd className="text-right text-sm text-cream">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {companies.length > 0 && (
              <section className="mt-14">
                <SectionLabel>Production</SectionLabel>
                <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
                  {companies.map((company) => (
                    <li key={company.id} title={company.name}>
                      {company.logo_path ? (
                        <img
                          src={tmdbImage(company.logo_path, "w185")}
                          alt={company.name}
                          // Logos passés en crème pour rester lisibles et homogènes sur fond sombre.
                          className="h-7 max-w-[120px] object-contain opacity-60 brightness-0 invert sepia-[.25] transition-opacity hover:opacity-100"
                        />
                      ) : (
                        <span className="text-sm text-cream-mute">{company.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

function MoviePageSkeleton() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl animate-pulse px-5 pb-28 pt-28 md:px-12 md:pt-36">
        <div className="h-3 w-20 bg-night-800" />
        <div className="mt-12 grid gap-12 md:grid-cols-[16rem_1fr] lg:grid-cols-[19rem_1fr] lg:gap-20">
          <div className="aspect-[2/3] w-36 bg-night-800 sm:w-44 md:w-full" />
          <div>
            <div className="h-3 w-40 bg-night-800" />
            <div className="mt-6 h-20 w-3/4 bg-night-700" />
            <div className="mt-6 h-3 w-56 bg-night-800" />
            <div className="mt-14 space-y-3">
              <div className="h-4 w-full bg-night-800" />
              <div className="h-4 w-11/12 bg-night-800" />
              <div className="h-4 w-4/5 bg-night-800" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function MovieNotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="label text-marquee">Introuvable</p>
        <h1 className="mt-5 font-serif text-5xl text-cream md:text-6xl">Ce titre n'est pas à l'affiche.</h1>
        <p className="mt-4 text-cream-mute">Il a peut-être été retiré de TMDB, ou le lien est incorrect.</p>
        <Link to="/" className="btn-solid mt-10">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
}
