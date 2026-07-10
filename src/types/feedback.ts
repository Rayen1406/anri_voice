import type { Database } from "@/types/database";

export type Feedback = Database["public"]["Tables"]["feedback"]["Row"];
export type FeedbackInsert =
  Database["public"]["Tables"]["feedback"]["Insert"];

export const CATEGORIES = [
  "Training",
  "Workshops",
  "Events",
  "Organization",
  "Communication",
  "Mentors",
  "Facilities",
  "Suggestions",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type RecommendFilter = "all" | "yes" | "no";
export type RatingFilter = "all" | "1" | "2" | "3" | "4" | "5";

export interface FeedbackFilters {
  search: string;
  rating: RatingFilter;
  category: Category | "all";
  recommend: RecommendFilter;
  from: string | null;
  to: string | null;
}

export interface FeedbackStats {
  total: number;
  averageRating: number;
  recommendRate: number;
  thisMonth: number;
  ratingDistribution: { rating: string; count: number }[];
  categoryDistribution: { category: string; count: number }[];
  monthlySubmissions: { month: string; count: number }[];
}
