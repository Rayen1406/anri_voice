import type { SessionId } from "@/utils/constants";

export type MediaKind = "image" | "video";

export interface MediaItem {
  /** Storage object name (unique within the session folder). */
  name: string;
  /** Full storage path: `${sessionId}/${name}`. */
  path: string;
  /** Public URL for inline display. */
  url: string;
  /** Public URL that forces a file download (Content-Disposition). */
  downloadUrl: string;
  kind: MediaKind;
  createdAt: string | null;
}

export type { SessionId };
