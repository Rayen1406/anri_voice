import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface LikeButtonProps {
  liked: boolean;
  count: number;
  onToggle: () => void;
  /** "overlay" sits on a media tile; "solid" is for the lightbox bar. */
  variant?: "overlay" | "solid";
  className?: string;
}

export function LikeButton({
  liked,
  count,
  onToggle,
  variant = "overlay",
  className,
}: LikeButtonProps) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={liked}
      aria-label={t("gallery.like")}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full text-sm font-medium transition-colors",
        variant === "overlay"
          ? "bg-black/45 px-2.5 py-1 text-white backdrop-blur-sm hover:bg-black/60"
          : "px-3 py-1.5 text-foreground hover:bg-accent",
        className,
      )}
    >
      <motion.span
        key={liked ? "on" : "off"}
        initial={{ scale: 0.6 }}
        animate={{ scale: liked ? [1, 1.35, 1] : 1 }}
        transition={{ duration: 0.3 }}
        className="flex"
      >
        <Heart
          className={cn(
            "h-4 w-4",
            liked ? "fill-rose-500 text-rose-500" : "fill-transparent",
          )}
        />
      </motion.span>
      {count > 0 && <span className="tabular-nums">{count}</span>}
    </button>
  );
}
