import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Images, Lock, Play } from "lucide-react";
import { MediaUploader } from "@/components/MediaUploader";
import { MediaLightbox } from "@/components/MediaLightbox";
import { LikeButton } from "@/components/LikeButton";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Card, CardContent } from "@/components/ui/card";
import { useSessionMedia } from "@/hooks/useSessionMedia";
import { useLikes } from "@/hooks/useLikes";
import { getErrorMessage } from "@/lib/errors";
import { isSupabaseConfigured } from "@/lib/env";
import {
  SESSIONS,
  isSessionUnlocked,
  type SessionId,
} from "@/utils/constants";
import { cn } from "@/lib/utils";

/** Locale-aware "6 Jul" formatter. */
function useDateFmt() {
  const { i18n } = useTranslation();
  return useMemo(
    () =>
      new Intl.DateTimeFormat(i18n.resolvedLanguage ?? i18n.language, {
        day: "numeric",
        month: "short",
      }),
    [i18n.resolvedLanguage, i18n.language],
  );
}

function SessionGrid({
  active,
  onSelect,
}: {
  active: SessionId | null;
  onSelect: (id: SessionId) => void;
}) {
  const { t } = useTranslation();
  const fmt = useDateFmt();
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {SESSIONS.map((session) => {
        const selected = active === session.id;
        const unlocked = isSessionUnlocked(session);
        const range = `${fmt.format(new Date(session.start))} – ${fmt.format(
          new Date(session.end),
        )}`;
        return (
          <button
            key={session.id}
            type="button"
            disabled={!unlocked}
            onClick={() => onSelect(session.id)}
            aria-pressed={selected}
            title={
              unlocked
                ? undefined
                : t("gallery.unlocksOn", { date: fmt.format(new Date(session.start)) })
            }
            className={cn(
              "relative flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-center transition-all",
              !unlocked
                ? "cursor-not-allowed border-dashed border-input opacity-60"
                : selected
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-input hover:border-primary/40 hover:bg-accent",
            )}
          >
            <span
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl text-base font-bold",
                !unlocked
                  ? "bg-muted text-muted-foreground"
                  : selected
                    ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
                    : "bg-primary/10 text-primary",
              )}
            >
              {unlocked ? session.number : <Lock className="h-4 w-4" />}
            </span>
            <span className="text-sm font-medium leading-tight">
              {t("sessions.label", { number: session.number })}
            </span>
            {unlocked ? (
              <span className="text-xs text-muted-foreground">{range}</span>
            ) : (
              <span className="text-xs text-muted-foreground">
                {t("gallery.unlocksOn", {
                  date: fmt.format(new Date(session.start)),
                })}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function MediaGrid({ sessionId }: { sessionId: SessionId }) {
  const { t } = useTranslation();
  const { items, loading, error, reload } = useSessionMedia(sessionId);
  const { isLiked, toggle, countOf } = useLikes(items);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <MediaUploader sessionId={sessionId} onUploaded={reload} />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">{t("gallery.galleryTitle")}</h3>
          {!loading && items.length > 0 && (
            <span className="text-sm text-muted-foreground">
              {t("gallery.count", { count: items.length })}
            </span>
          )}
        </div>

        {loading ? (
          <LoadingSpinner label={t("gallery.loading")} className="mx-auto my-10" />
        ) : error ? (
          <EmptyState title={t("errors.title")} description={getErrorMessage(error, t)} />
        ) : items.length === 0 ? (
          <EmptyState
            icon={Images}
            title={t("gallery.empty")}
            description={t("gallery.emptyDesc")}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item, i) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.03, 0.4) }}
                className="group relative aspect-square overflow-hidden rounded-xl border bg-muted"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="h-full w-full"
                  aria-label={t("gallery.open")}
                >
                  {item.kind === "video" ? (
                    <>
                      <video
                        src={item.url}
                        className="h-full w-full object-cover"
                        muted
                        playsInline
                        preload="metadata"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/40">
                        <Play className="h-8 w-8 text-white" fill="currentColor" />
                      </span>
                    </>
                  ) : (
                    <img
                      src={item.url}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </button>
                <div className="absolute bottom-2 start-2 z-10">
                  <LikeButton
                    liked={isLiked(item.path)}
                    count={countOf(item.path)}
                    onToggle={() => toggle(item.path)}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <MediaLightbox
        items={items}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        isLiked={isLiked}
        countOf={countOf}
        onToggleLike={toggle}
      />
    </div>
  );
}

export default function Gallery() {
  const { t } = useTranslation();
  const [active, setActive] = useState<SessionId | null>(null);

  return (
    <div className="relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-3xl" />
      <div className="container max-w-4xl py-14 md:py-20">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            {t("gallery.title")}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
            {t("gallery.subtitle")}
          </p>
        </div>

        <Card className="shadow-xl shadow-primary/5">
          <CardContent className="space-y-6 p-6 md:p-8">
            <div>
              <h2 className="mb-3 font-semibold">{t("gallery.chooseSession")}</h2>
              <SessionGrid active={active} onSelect={setActive} />
            </div>

            {!isSupabaseConfigured ? (
              <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-700 dark:text-amber-300">
                {t("gallery.notConfigured")}
              </p>
            ) : active ? (
              <MediaGrid sessionId={active} />
            ) : (
              <EmptyState icon={Images} title={t("gallery.selectPrompt")} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
