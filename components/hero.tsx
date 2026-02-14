"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const scope = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        return;
      }

      gsap.from("[data-hero-word]", {
        y: 50,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.1
      });

      gsap.from("[data-hero-subtitle]", {
        autoAlpha: 0,
        y: 14,
        duration: 0.6,
        delay: 0.35,
        ease: "power2.out"
      });

      gsap.from("[data-hero-cta]", {
        autoAlpha: 0,
        y: 12,
        duration: 0.6,
        delay: 0.5,
        ease: "power2.out"
      });

      gsap.to("[data-orb]", {
        y: "random(-18, 18)",
        x: "random(-10, 10)",
        duration: 5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        stagger: 0.5
      });
    },
    { scope }
  );

  return (
    <section ref={scope} className="relative isolate overflow-hidden px-6 pb-24 pt-28 md:px-12 lg:px-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.15),transparent_56%),linear-gradient(160deg,rgba(20,20,25,1),rgba(8,8,10,1))]" />
      <div
        data-orb
        className="pointer-events-none absolute -left-16 top-20 -z-10 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl"
      />
      <div
        data-orb
        className="pointer-events-none absolute right-0 top-2 -z-10 h-72 w-72 rounded-full bg-zinc-200/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-6">
          <p
            data-hero-subtitle
            className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.25em] text-zinc-300 backdrop-blur"
          >
            Editorial Portraiture • 2026 Collection
          </p>

          <h1 className="font-serif text-5xl font-medium leading-[0.95] tracking-tight text-zinc-100 md:text-7xl lg:text-8xl">
            <span data-hero-word className="mr-3 inline-block">Light.</span>
            <span data-hero-word className="mr-3 inline-block">Texture.</span>
            <span data-hero-word className="inline-block text-amber-300">Presence.</span>
          </h1>

          <p data-hero-subtitle className="max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
            A fashion-forward study in atmosphere and geometry. Built for agencies, magazines, and art buyers who
            value detail-rich visual storytelling.
          </p>

          <a
            data-hero-cta
            href="#gallery"
            className="inline-flex items-center rounded-full border border-amber-300/40 bg-amber-300/10 px-5 py-2 text-sm uppercase tracking-[0.18em] text-amber-200 transition hover:bg-amber-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Explore Gallery
          </a>
        </div>

        <div className="glass-panel relative rounded-3xl p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Visual manifesto</p>
          <p className="mt-4 text-sm leading-relaxed text-zinc-300">
            Swiss-influenced type, sculpted contrast, and cinematic depth. Each frame carries tone discipline with a
            single amber accent for identity continuity.
          </p>
        </div>
      </div>
    </section>
  );
}
