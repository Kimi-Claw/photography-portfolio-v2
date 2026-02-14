"use client";

import { Star } from "lucide-react";
import { useId } from "react";

type RatingStarsProps = {
  rating: number;
  onRate: (rating: number) => void;
  label: string;
  compact?: boolean;
};

export function RatingStars({ rating, onRate, label, compact = false }: RatingStarsProps) {
  const groupId = useId();

  return (
    <div className="inline-flex items-center gap-1" role="radiogroup" aria-label={label} aria-describedby={groupId}>
      <span id={groupId} className="sr-only">
        Use arrow keys to choose a rating from 1 to 5 stars.
      </span>
      {Array.from({ length: 5 }).map((_, index) => {
        const value = index + 1;
        const selected = value === rating;
        const active = value <= rating;

        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`Set rating to ${value} star${value > 1 ? "s" : ""}`}
            tabIndex={selected || (rating === 0 && value === 1) ? 0 : -1}
            className={`rounded-full p-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
              compact ? "hover:scale-110" : "hover:scale-105"
            }`}
            onClick={(event) => {
              event.stopPropagation();
              onRate(value);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                event.preventDefault();
                onRate(Math.min(5, Math.max(1, rating) + 1));
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                event.preventDefault();
                onRate(Math.max(1, Math.max(1, rating) - 1));
              }
              if (event.key === "Home") {
                event.preventDefault();
                onRate(1);
              }
              if (event.key === "End") {
                event.preventDefault();
                onRate(5);
              }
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
