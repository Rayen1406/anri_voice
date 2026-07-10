import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { createPortal } from "react-dom";
import { LikeButton } from "@/components/LikeButton";
import type { MediaItem } from "@/types/media";

interface MediaLightboxProps {
  items: MediaItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
  isLiked: (path: string) => boolean;
  countOf: (path: string) => number;
  onToggleLike: (path: string) => void;
}

export function MediaLightbox({
  items,
  index,
  onClose,
  onNavigate,
  isLiked,
  countOf,
  onToggleLike,
}: MediaLightboxProps) {
  const { t } = useTranslation();
  const open = index !== null;
  const item = open ? items[index] : null;

  const go = useCallback(
    (dir: number) => {
      if (index === null) return;
      const next = (index + dir + items.length) % items.length;
      onNavigate(next);
    },
    [index, items.length, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t("gallery.close")}
            className="absolute end-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label={t("gallery.previous")}
                className="absolute start-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label={t("gallery.next")}
                className="absolute end-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6 rtl:rotate-180" />
              </button>
            </>
          )}

          <motion.div
            key={item.path}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="flex max-h-[86vh] w-full max-w-4xl flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex min-h-0 flex-1 items-center justify-center"
              onDoubleClick={() => onToggleLike(item.path)}
            >
              {item.kind === "video" ? (
                <video
                  src={item.url}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[76vh] max-w-full rounded-xl"
                />
              ) : (
                <img
                  src={item.url}
                  alt=""
                  className="max-h-[76vh] max-w-full rounded-xl object-contain"
                />
              )}
            </div>

            <div className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-2.5 backdrop-blur">
              <LikeButton
                liked={isLiked(item.path)}
                count={countOf(item.path)}
                onToggle={() => onToggleLike(item.path)}
                variant="solid"
                className="text-white hover:bg-white/15"
              />
              <a
                href={item.downloadUrl}
                download
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white/90"
              >
                <Download className="h-4 w-4" />
                {t("gallery.download")}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
