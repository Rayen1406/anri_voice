import { requireSupabase } from "@/lib/supabase";

/** Fetch like counts for a set of media paths. Missing paths default to 0. */
export async function fetchLikeCounts(
  paths: string[],
): Promise<Record<string, number>> {
  if (paths.length === 0) return {};
  const client = requireSupabase();
  const { data, error } = await client
    .from("media_likes")
    .select("path, likes")
    .in("path", paths);
  if (error) throw new Error(error.message);

  const map: Record<string, number> = {};
  for (const row of data ?? []) map[row.path] = row.likes;
  return map;
}

/** Toggle a like for a media path and return the new global count. */
export async function toggleLike(
  path: string,
  liked: boolean,
): Promise<number> {
  const client = requireSupabase();
  const { data, error } = await client.rpc("toggle_media_like", {
    p_path: path,
    p_liked: liked,
  });
  if (error) throw new Error(error.message);
  return typeof data === "number" ? data : 0;
}
