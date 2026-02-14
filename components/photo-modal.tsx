"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { X } from "lucide-react";
import type { PhotoItem } from "@/lib/photos";
import { RatingStars } from "@/components/rating-stars";

type PhotoModalProps = {
  photo: PhotoItem | null;
  rating: number;
  onClose: () => void;
  onRate: (id: number, value: number) => void;
};

export function PhotoModal({ photo, rating, onClose, onRate }: PhotoModalProps) {
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!photo || !backdropRef.current || !cardRef.current) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      return;
    }

    const timeline = gsap.timeline();
    timeline
      .fromTo(backdropRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.24, ease: "power2.out" })
      .fromTo(
        cardRef.current,
        { autoAlpha: 0, y: 24, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out" },
        "<"
      );

    return () => {
      timeline.kill();
    };
  }, [photo]);

  useEffect(() => {
    if (!photo) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photo, onClose]);

  useEffect(() => {
    if (!photo) {
      previousFocusRef.current?.focus();
      return;
    }

    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();
  }, [photo]);

  useEffect(() => {
    if (!photo || !cardRef.current) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") {
        return;
      }

      const focusable = cardRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusable || focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photo]);

  if (!photo) {
    return null;
  }

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 grid place-items-center bg-zinc-950/85 px-4 py-8 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClick={onClose}
    >
      <div
        ref={cardRef}
        className="glass-panel relative w-full max-w-5xl overflow-hidden rounded-3xl shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close photo modal"
          className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-zinc-900/85 p-2 text-zinc-100 transition hover:scale-105 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="grid gap-0 md:grid-cols-[1.5fr_1fr]">
          <div className="relative min-h-[22rem]">
            <Image
              src={photo.src}
              alt={photo.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 65vw"
              priority
            />
          </div>

          <div className="flex flex-col justify-between gap-8 p-7">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">{photo.location}</p>
              <h3 id={titleId} className="text-3xl font-medium tracking-tight text-zinc-50">
                {photo.title}
              </h3>
              <p id={descriptionId} className="max-w-prose text-sm leading-relaxed text-zinc-300">
                {photo.description}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-zinc-300">Audience rating</p>
              <RatingStars
                rating={rating}
                label={`Rate ${photo.title}`}
                onRate={(value) => onRate(photo.id, value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
