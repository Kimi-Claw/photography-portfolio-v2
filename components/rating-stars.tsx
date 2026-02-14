"use client";

import { Star } from "lucide-react";

type RatingStarsProps = {
  rating: number;
  onRate: (rating: number) => void;
  label: string;
  compact?: boolean;
};

export function RatingStars({ rating, onRate, label, compact = false }: RatingStarsProps) {
  return (
    <div className="inline-flex items-center gap-1" role="radiogroup" aria-label={label}>
      {Array.from({ length: 5 }).map((_, index) => {
        const value = index + 1;
        const active = value <= rating;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`Set rating to ${value} star${value > 1 ? "s" : ""}`}
            className={`rounded-full p-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
              compact ? "hover:scale-110" : "hover:scale-105"
            }`}
            onClick={(event) => {
              event.stopPropagation();
              onRate(value);
            }}
          >
            <Star
              size={compact ? 14 : 18}
              strokeWidth={1.75}
              fill={active ? "#f7b955" : "transparent"}
              color={active ? "#f7b955" : "#a1a1aa"}
            />
          </button>
        );
      })}
    </div>
  );
}
