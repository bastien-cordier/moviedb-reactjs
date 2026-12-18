import React from "react";
import Logo from "./Logo.js";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-night-950">
      <div className="grid gap-8 px-5 py-12 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-16 md:px-12">
        <Logo />
        <p className="max-w-md text-sm leading-relaxed text-cream-mute">
          Données fournies par{" "}
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noreferrer"
            className="text-cream underline decoration-cream/30 underline-offset-4 transition-colors hover:text-marquee hover:decoration-marquee"
          >
            TMDB
          </a>
          . Ce produit utilise l'API TMDB sans être approuvé ni certifié par TMDB.
        </p>
        <p className="label">Développé par Bastien CORDIER</p>
      </div>
    </footer>
  );
}
