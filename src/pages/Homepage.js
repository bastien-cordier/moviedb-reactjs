import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import ApiMovie from "../ApiMovie.js";
import FeaturedMovie, { FeaturedMovieSkeleton } from "../components/FeaturedMovie.js";
import MovieSection, { MovieSectionSkeleton } from "../components/MovieSection.js";
import { NAV_ITEMS } from "../components/Header.js";

// Les rangées suivent l'ordre (et donc la numérotation) du header.
const SECTION_ORDER = NAV_ITEMS.map((item) => item.slug);

export default function Homepage() {
  const [moviesList, setMoviesList] = useState([]);
  const [featured, setFeatured] = useState(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [hasError, setHasError] = useState(false);
  const location = useLocation();

  const pickFeatured = useCallback(async (list, excludeId) => {
    const pool = (list.find((s) => s.slug === "top-rated")?.items.results ?? []).filter(
      (movie) => movie.id !== excludeId && movie.backdrop_path
    );
    if (!pool.length) return;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setFeatured(await ApiMovie.getyMovieInfo(chosen.id, "movie"));
  }, []);

  useEffect(() => {
    const loadAllMovies = async () => {
      try {
        const list = await ApiMovie.getHomeMovies();
        list.sort((a, b) => SECTION_ORDER.indexOf(a.slug) - SECTION_ORDER.indexOf(b.slug));
        setMoviesList(list);
        await pickFeatured(list);
      } catch (error) {
        console.error(error);
        setHasError(true);
      }
    };
    loadAllMovies();
  }, [pickFeatured]);

  // Liens du header vers une rangée (/#slug) : on scrolle une fois les rangées chargées.
  useEffect(() => {
    if (!location.hash || !moviesList.length) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.hash, moviesList.length]);

  const handleShuffle = async () => {
    setIsShuffling(true);
    try {
      await pickFeatured(moviesList, featured?.id);
    } finally {
      setIsShuffling(false);
    }
  };

  if (hasError) {
    return (
      <main className="grid min-h-screen place-items-center px-5 text-center">
        <div>
          <p className="label text-marquee">Projection interrompue</p>
          <h1 className="mt-5 font-serif text-5xl text-cream md:text-6xl">Impossible de charger les films.</h1>
          <p className="mt-4 text-cream-mute">Vérifiez votre connexion ou votre clé API TMDB, puis réessayez.</p>
          <button type="button" onClick={() => window.location.reload()} className="btn-solid mt-10">
            Réessayer
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="pb-20">
      {featured ? (
        <FeaturedMovie key={featured.id} movie={featured} onShuffle={handleShuffle} isShuffling={isShuffling} />
      ) : (
        <FeaturedMovieSkeleton />
      )}

      {/* Les rangées remontent légèrement sur le hero, pour un effet de profondeur. */}
      <div className="relative z-10 -mt-28 md:-mt-36">
        {moviesList.length
          ? moviesList.map((section) => (
              <MovieSection key={section.slug} slug={section.slug} title={section.title} items={section.items} />
            ))
          : Array.from({ length: 3 }, (_, i) => <MovieSectionSkeleton key={i} />)}
      </div>
    </main>
  );
}
