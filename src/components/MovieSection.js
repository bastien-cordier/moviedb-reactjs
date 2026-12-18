import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import "swiper/css";
import MovieCard, { MovieCardSkeleton } from "./MovieCard.js";
import { sectionNumber } from "./Header.js";

const ARROW = "btn-square [&.swiper-button-disabled]:pointer-events-none [&.swiper-button-disabled]:opacity-25";

export default function MovieSection({ slug, title, items }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const results = (items?.results ?? []).filter((item) => item.media_type !== "person");
  if (!results.length) return null;

  return (
    <section id={slug} className="relative scroll-mt-24 pt-10 md:pt-14">
      <header className="flex items-end justify-between gap-6 px-5 md:px-12">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-marquee">{sectionNumber(slug)}</span>
          <h2 className="font-serif text-3xl leading-none text-cream md:text-[2.75rem]">{title}</h2>
        </div>

        <div className="flex items-center gap-5">
          <span className="label hidden sm:inline">{results.length} titres</span>
          <div className="hidden gap-2 md:flex">
            <button ref={prevRef} type="button" aria-label={`${title} : précédents`} className={ARROW}>
              <span aria-hidden="true">←</span>
            </button>
            <button ref={nextRef} type="button" aria-label={`${title} : suivants`} className={ARROW}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </header>

      <Swiper
        modules={[Navigation]}
        slidesPerView="auto"
        spaceBetween={16}
        slidesOffsetBefore={20}
        slidesOffsetAfter={20}
        breakpoints={{
          768: { spaceBetween: 24, slidesOffsetBefore: 48, slidesOffsetAfter: 48 },
        }}
        grabCursor
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current;
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        className="!pb-2 !pt-7"
      >
        {results.map((item) => (
          <SwiperSlide key={item.id}>
            <MovieCard item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export function MovieSectionSkeleton() {
  return (
    <section className="pt-10 md:pt-14">
      <div className="mx-5 h-9 w-56 animate-pulse bg-night-800 md:mx-12" />
      <div className="flex gap-4 overflow-hidden px-5 pt-7 md:gap-6 md:px-12">
        {Array.from({ length: 8 }, (_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}
