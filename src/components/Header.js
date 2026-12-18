import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.js";

// Ordre = ordre des rangées sur l'accueil ; le numéro est repris dans chaque rangée.
export const NAV_ITEMS = [
  { slug: "trend-allweek", label: "Tendances" },
  { slug: "top-rated", label: "Mieux notés" },
  { slug: "nowplaying", label: "Au cinéma" },
  { slug: "upcoming", label: "À venir" },
  { slug: "action", label: "Action" },
];

export const sectionNumber = (slug) =>
  String(NAV_ITEMS.findIndex((item) => item.slug === slug) + 1).padStart(2, "0");

export default function Header() {
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      setIsScrolled(y > 24);
      // On masque la barre en descendant, on la ré-affiche dès qu'on remonte.
      setIsHidden(y > 120 && y > lastScrollY.current);
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (slug) => {
    if (location.pathname !== "/") return;
    document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-origin-border transition-[transform,background-color,border-color] duration-500 ease-out ${
        isHidden ? "-translate-y-full" : "translate-y-0"
      } ${
        isScrolled
          ? "border-cream/10 bg-night-950/90 backdrop-blur-lg"
          : "border-transparent bg-gradient-to-b from-night-950/90 via-night-950/50 to-transparent"
      }`}
    >
      <nav className="flex h-16 items-center justify-between gap-10 px-5 md:h-20 md:px-12">
        <Link
          to="/"
          aria-label="MyMovieDB, accueil"
          className="transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-marquee"
        >
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map(({ slug, label }) => {
            const isActive = location.pathname === "/" && location.hash === `#${slug}`;
            return (
              <li key={slug}>
                <Link
                  to={`/#${slug}`}
                  onClick={() => scrollToSection(slug)}
                  className={`group label flex items-baseline gap-2 transition-colors hover:text-cream focus-visible:text-cream focus-visible:outline-none ${
                    isActive ? "!text-cream" : ""
                  }`}
                >
                  <span className={`transition-colors group-hover:text-marquee ${isActive ? "text-marquee" : "text-cream-faint"}`}>
                    {sectionNumber(slug)}
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
