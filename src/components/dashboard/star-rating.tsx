"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  count?: number;
  value?: number;
  onChange?: (rating: number) => void;
}

export function StarRating({ count = 5, value = 0, onChange }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);
  const stars = Array(count).fill(0);

  const handleClick = (rating: number) => {
    if (onChange) {
        onChange(rating);
    }
  };

  return (
    <div className="flex items-center gap-1">
      {stars.map((_, i) => {
        const ratingValue = i + 1;
        return (
          <Star
            key={i}
            className={cn(
              "h-6 w-6 cursor-pointer transition-colors",
              ratingValue <= (hoverRating || value)
                ? "text-yellow-400 fill-yellow-400"
                : "text-muted-foreground/50"
            )}
            onClick={() => handleClick(ratingValue)}
            onMouseEnter={() => setHoverRating(ratingValue)}
            onMouseLeave={() => setHoverRating(0)}
          />
        );
      })}
    </div>
  );
}
