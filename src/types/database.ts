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
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
