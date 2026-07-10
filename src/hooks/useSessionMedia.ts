import { useCallback, useEffect, useState } from "react";
import { listMedia } from "@/services/media.service";
import { isSupabaseConfigured } from "@/lib/env";
import type { MediaItem, SessionId } from "@/types/media";

/** Loads and refreshes the media list for a single session. */
export function useSessionMedia(sessionId: SessionId | null) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!sessionId || !isSupabaseConfigured) {
      setItems([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      setItems(await listMedia(sessionId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load media");
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    void load();
  }, [load]);

  return { items, loading, error, reload: load };
}
