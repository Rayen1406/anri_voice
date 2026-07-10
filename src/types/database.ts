/** Generated-style Supabase schema types for the `feedback` table. */
export type Database = {
  public: {
    Tables: {
      feedback: {
        Row: {
          id: string;
          created_at: string;
          rating: number;
          category: string;
          message: string;
          nickname: string | null;
          recommend: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          rating: number;
          category: string;
          message: string;
          nickname?: string | null;
          recommend: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["feedback"]["Insert"]>;
        Relationships: [];
      };
      media_likes: {
        Row: {
          path: string;
          likes: number;
          updated_at: string;
        };
        Insert: {
          path: string;
          likes?: number;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["media_likes"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      toggle_media_like: {
        Args: { p_path: string; p_liked: boolean };
        Returns: number;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
