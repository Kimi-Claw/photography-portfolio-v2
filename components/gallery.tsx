"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { photos } from "@/lib/photos";
import { RatingStars } from "@/components/rating-stars";
import { PhotoModal } from "@/components/photo-modal";

gsap.registerPlugin(useGSAP);

type RatingsMap = Record<number, number>;

const spanClasses: Record<(typeof photos)[number]["span"], string> = {
  normal: "md:col-span-1 md:row-span-1",
  wide: "md:col-span-2 md:row-span-1",
  tall: "md:col-span-1 md:row-span-2",
  large: "md:col-span-2 md:row-span-2"
};

export function Gallery() {
  const scope = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [ratings, setRatings] = useState<RatingsMap>(() =>
    Object.fromEntries(photos.map((photo) => [photo.id, photo.initialRating]))
  );

  const activePhoto = useMemo(() => photos.find((photo) => photo.id === activeId) ?? null, [activeId]);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        return;
      }

      gsap.from("[data-gallery-card]", {
        y: 36,
        autoAlpha: 0,
        duration: 0.65,
        ease: "power3.out",
        stagger: 0.1
      });
    },
    { scope }
  );

  const updateRating = (id: number, value: number) => {
    setRatings((previous) => ({ ...previous, [id]: value }));
  };

  return (
    <section ref={scope} id="gallery" aria-labelledby="gallery-heading" className="mx-auto max-w-6xl px-6 pb-24 md:px-12 lg:px-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 id="gallery-heading" className="text-3xl font-medium tracking-tight text-zinc-100 md:text-4xl">
          Curated Frames
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-zinc-400">
          A bento-style sequence balancing editorial tension and softness. Hover, explore, and rate each frame.
        </p>
      </div>

      <div data-gallery-grid className="grid auto-rows-[13rem] gap-4 md:grid-cols-3 md:auto-rows-[10rem]">
        {photos.map((photo) => (
          <article
            key={photo.id}
            data-gallery-card
            className={`glass-panel group relative overflow-hidden rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_rgba(0,0,0,0.45)] ${spanClasses[photo.span]}`}
          >
            <button
              type="button"
              aria-label={`Open ${photo.title} photo details`}
              className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              onClick={() => setActiveId(photo.id)}
              onMouseMove={(event) => {
                const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                if (reducedMotion) {
                  return;
                }
                const card = event.currentTarget.parentElement;
                if (!card) {
                  return;
                }
                const rect = card.getBoundingClientRect();
                const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -4;
                const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
                card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
              }}
              onMouseLeave={(event) => {
                const card = event.currentTarget.parentElement;
                if (!card) {
                  return;
                }
                card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) scale(1)";
              }}
            />

            <Image
              src={photo.src}
              alt={`${photo.title}, photographed in ${photo.location}`}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 z-20 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-300">{photo.location}</p>
                <ArrowUpRight size={16} className="text-amber-300 opacity-70 transition group-hover:opacity-100" />
              </div>

              <h3 className="text-xl tracking-tight text-zinc-50">{photo.title}</h3>
              <p className="sr-only">{photo.description}</p>

              <div className="mt-3 inline-flex rounded-full border border-white/20 bg-zinc-900/75 px-2 py-1 backdrop-blur-sm">
                <RatingStars
                  compact
                  rating={ratings[photo.id]}
                  label={`Rate ${photo.title}`}
                  onRate={(value) => updateRating(photo.id, value)}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <PhotoModal
        photo={activePhoto}
        rating={activePhoto ? ratings[activePhoto.id] : 0}
        onClose={() => setActiveId(null)}
        onRate={updateRating}
      />
    </section>
  );
}
