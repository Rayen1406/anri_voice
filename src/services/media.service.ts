import { requireSupabase } from "@/lib/supabase";
import { MEDIA_BUCKET } from "@/utils/constants";
import type { MediaItem, MediaKind, SessionId } from "@/types/media";

const VIDEO_EXT = ["mp4", "webm", "mov", "m4v", "ogg", "avi", "mkv"];

function extOf(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

/** Classify a file/object name as image or video (defaults to image). */
export function kindOf(name: string): MediaKind {
  return VIDEO_EXT.includes(extOf(name)) ? "video" : "image";
}

/** True if the file's MIME type is an accepted image or video. */
export function isAcceptedType(file: File): boolean {
  return file.type.startsWith("image/") || file.type.startsWith("video/");
}

function randomId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/** Upload a single file to a session folder. Returns its public URL. */
export async function uploadMedia(
  sessionId: SessionId,
  file: File,
): Promise<string> {
  const client = requireSupabase();
  const ext = extOf(file.name) || (file.type.split("/")[1] ?? "bin");
  const path = `${sessionId}/${randomId()}.${ext}`;
  const { error } = await client.storage
    .from(MEDIA_BUCKET)
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw new Error(error.message);
  return client.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** List all media in a session folder, newest first. */
export async function listMedia(sessionId: SessionId): Promise<MediaItem[]> {
  const client = requireSupabase();
  const { data, error } = await client.storage.from(MEDIA_BUCKET).list(sessionId, {
    limit: 200,
    sortBy: { column: "created_at", order: "desc" },
  });
  if (error) throw new Error(error.message);

  const bucket = client.storage.from(MEDIA_BUCKET);
  return (data ?? [])
    .filter((obj) => obj.name && obj.id !== null)
    .map((obj) => {
      const path = `${sessionId}/${obj.name}`;
      return {
        name: obj.name,
        path,
        url: bucket.getPublicUrl(path).data.publicUrl,
        downloadUrl: bucket.getPublicUrl(path, { download: true }).data.publicUrl,
        kind: kindOf(obj.name),
        createdAt: obj.created_at ?? null,
      } satisfies MediaItem;
    });
}
