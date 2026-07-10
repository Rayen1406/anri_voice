import { useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  labels?: string[];
  hint?: string;
}

const SIZES = { sm: "h-4 w-4", md: "h-7 w-7", lg: "h-9 w-9" };

export function RatingStars({
  value,
  onChange,
  readOnly = false,
  size = "lg",
  className,
  labels,
  hint,
}: RatingStarsProps) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div
        className="flex items-center gap-1.5"
        role={readOnly ? undefined : "radiogroup"}
        aria-label="Rating"
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= active;
          return (
            <motion.button
              key={star}
              type="button"
              disabled={readOnly}
              whileTap={readOnly ? undefined : { scale: 0.85 }}
              whileHover={readOnly ? undefined : { scale: 1.12 }}
              onMouseEnter={() => !readOnly && setHover(star)}
              onMouseLeave={() => !readOnly && setHover(0)}
              onClick={() => !readOnly && onChange?.(star)}
              className={cn(
                "rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                readOnly && "cursor-default",
              )}
              role={readOnly ? undefined : "radio"}
              aria-checked={value === star}
              aria-label={`${star}`}
            >
              <Star
                className={cn(
                  SIZES[size],
                  "transition-colors",
                  filled
                    ? "fill-amber-400 text-amber-400"
                    : "fill-transparent text-muted-foreground/40",
                )}
              />
            </motion.button>
          );
        })}
      </div>
      {!readOnly && (labels || hint) && (
        <span className="h-5 text-sm font-medium text-muted-foreground">
          {active && labels ? labels[active - 1] : hint}
        </span>
      )}
    </div>
  );
}
