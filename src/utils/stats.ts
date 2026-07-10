import { format, parseISO } from "date-fns";
import { CATEGORIES, type Feedback, type FeedbackStats } from "@/types/feedback";

/** Aggregate raw feedback rows into dashboard statistics. */
export function computeStats(rows: Feedback[]): FeedbackStats {
  const total = rows.length;
  const averageRating =
    total === 0
      ? 0
      : rows.reduce((sum, r) => sum + r.rating, 0) / total;
  const recommendCount = rows.filter((r) => r.recommend).length;
  const recommendRate = total === 0 ? 0 : (recommendCount / total) * 100;

  const now = new Date();
  const thisMonth = rows.filter((r) => {
    const d = parseISO(r.created_at);
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    );
  }).length;

  const ratingDistribution = [1, 2, 3, 4, 5].map((star) => ({
    rating: `${star}★`,
    count: rows.filter((r) => r.rating === star).length,
  }));

  const categoryDistribution = CATEGORIES.map((category) => ({
    category,
    count: rows.filter((r) => r.category === category).length,
  })).filter((c) => c.count > 0);

  const monthlyMap = new Map<string, number>();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    monthlyMap.set(format(d, "MMM yyyy"), 0);
  }
  for (const r of rows) {
    const key = format(parseISO(r.created_at), "MMM yyyy");
    if (monthlyMap.has(key)) {
      monthlyMap.set(key, (monthlyMap.get(key) ?? 0) + 1);
    }
  }
  const monthlySubmissions = Array.from(monthlyMap, ([month, count]) => ({
    month,
    count,
  }));

  return {
    total,
    averageRating,
    recommendRate,
    thisMonth,
    ratingDistribution,
    categoryDistribution,
    monthlySubmissions,
  };
}
