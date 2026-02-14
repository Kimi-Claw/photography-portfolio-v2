"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function AtmosphericDetails() {
  const scope = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        return;
      }

      gsap.to("[data-particle]", {
        y: "random(-30, 30)",
        x: "random(-20, 20)",
        autoAlpha: "random(0.2, 0.8)",
        duration: "random(4, 9)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.18
      });
    },
    { scope }
  );

  return (
    <div ref={scope} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {Array.from({ length: 16 }).map((_, idx) => (
        <span
          key={idx}
          data-particle
          className="absolute rounded-full bg-white/20 blur-sm"
          style={{
            width: `${(idx % 4) + 5}px`,
            height: `${(idx % 4) + 5}px`,
            top: `${(idx * 17) % 95}%`,
            left: `${(idx * 13) % 95}%`
          }}
        />
      ))}
    </div>
  );
}
