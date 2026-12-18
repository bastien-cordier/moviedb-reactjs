import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden px-5 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 select-none font-serif text-[48vw] italic leading-none text-cream/[0.035]"
      >
        404
      </div>

      <div className="motion-safe:animate-fade-up">
        <p className="label text-marquee">Erreur 404 — Fin de bobine</p>
        <h1 className="mt-6 font-serif text-6xl leading-[0.9] text-cream md:text-8xl">
          Cette bobine
          <br />
          <em>s'est perdue.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-cream-mute">
          La page que vous cherchez n'existe pas, ou elle est restée en salle de montage.
        </p>
        <Link to="/" className="btn-solid mt-10">
          Retour à l'accueil <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
