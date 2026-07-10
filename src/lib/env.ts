/** Typed, validated access to Vite environment variables. */
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const env = {
  supabaseUrl: url ?? "",
  supabaseAnonKey: anonKey ?? "",
};

/** True only when both Supabase credentials are present. */
export const isSupabaseConfigured = Boolean(url && anonKey);
