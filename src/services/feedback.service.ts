import { requireSupabase } from "@/lib/supabase";
import type { Feedback, FeedbackInsert } from "@/types/feedback";
import type { FeedbackFormOutput } from "@/lib/schema";

/** Insert a new anonymous feedback row. Available to anyone (RLS: INSERT). */
export async function submitFeedback(
  values: FeedbackFormOutput,
): Promise<void> {
  const client = requireSupabase();
  const payload: FeedbackInsert = {
    rating: values.rating,
    category: values.category,
    message: values.message,
    recommend: values.recommend,
    nickname: values.nickname ? values.nickname : null,
  };
  const { error } = await client.from("feedback").insert(payload);
  if (error) throw new Error(error.message);
}

/** Fetch all feedback, newest first. Requires an authenticated admin (RLS). */
export async function fetchAllFeedback(): Promise<Feedback[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("feedback")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}
