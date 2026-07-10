import { useCallback, useEffect, useState } from "react";
import { fetchLikeCounts, toggleLike } from "@/services/likes.service";
import { isSupabaseConfigured } from "@/lib/env";
import type { MediaItem } from "@/types/media";

const STORAGE_KEY = "anri-voice-liked";

function readLiked(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function persistLiked(set: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
  } catch {
    /* ignore quota / privacy-mode errors */
  }
}

/** Manages like counts + this browser's liked state for a list of media. */
export function useLikes(items: MediaItem[]) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [liked, setLiked] = useState<Set<string>>(() => readLiked());

  const paths = items.map((i) => i.path).join("|");

  useEffect(() => {
    if (!isSupabaseConfigured || items.length === 0) {
      setCounts({});
      return;
    }
    let cancelled = false;
    fetchLikeCounts(items.map((i) => i.path))
      .then((map) => {
        if (!cancelled) setCounts(map);
      })
      .catch(() => {
        /* likes are non-critical; ignore load errors */
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paths]);

  const isLiked = useCallback((path: string) => liked.has(path), [liked]);

  const toggle = useCallback(
    (path: string) => {
      const willLike = !liked.has(path);

      // Optimistic UI update.
      setLiked((prev) => {
        const next = new Set(prev);
        if (willLike) next.add(path);
        else next.delete(path);
        persistLiked(next);
        return next;
      });
      setCounts((prev) => ({
        ...prev,
        [path]: Math.max((prev[path] ?? 0) + (willLike ? 1 : -1), 0),
      }));

      void toggleLike(path, willLike)
        .then((serverCount) => {
          setCounts((prev) => ({ ...prev, [path]: serverCount }));
        })
        .catch(() => {
          // Roll back on failure.
          setLiked((prev) => {
            const next = new Set(prev);
            if (willLike) next.delete(path);
            else next.add(path);
            persistLiked(next);
            return next;
          });
          setCounts((prev) => ({
            ...prev,
            [path]: Math.max((prev[path] ?? 0) + (willLike ? -1 : 1), 0),
          }));
        });
    },
    [liked],
  );

  const countOf = useCallback((path: string) => counts[path] ?? 0, [counts]);

  return { isLiked, toggle, countOf };
}
