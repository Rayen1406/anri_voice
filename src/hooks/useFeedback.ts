import { useCallback, useEffect, useMemo, useState } from "react";
import { parseISO } from "date-fns";
import { fetchAllFeedback } from "@/services/feedback.service";
import { computeStats } from "@/utils/stats";
import type { Feedback, FeedbackFilters } from "@/types/feedback";

const EMPTY_FILTERS: FeedbackFilters = {
  search: "",
  rating: "all",
  category: "all",
  recommend: "all",
  from: null,
  to: null,
};

/** Loads all feedback for the admin dashboard and exposes derived views. */
export function useFeedback() {
  const [data, setData] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FeedbackFilters>(EMPTY_FILTERS);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchAllFeedback());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load feedback");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    return data.filter((row) => {
      if (filters.rating !== "all" && row.rating !== Number(filters.rating)) {
        return false;
      }
      if (filters.category !== "all" && row.category !== filters.category) {
        return false;
      }
      if (filters.recommend !== "all") {
        const wantYes = filters.recommend === "yes";
        if (row.recommend !== wantYes) return false;
      }
      if (filters.search.trim()) {
        const q = filters.search.trim().toLowerCase();
        const haystack = `${row.message} ${row.nickname ?? ""} ${row.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      const created = parseISO(row.created_at).getTime();
      if (filters.from && created < new Date(filters.from).getTime()) {
        return false;
      }
      if (filters.to) {
        const end = new Date(filters.to);
        end.setHours(23, 59, 59, 999);
        if (created > end.getTime()) return false;
      }
      return true;
    });
  }, [data, filters]);

  const stats = useMemo(() => computeStats(data), [data]);

  const resetFilters = useCallback(() => setFilters(EMPTY_FILTERS), []);

  return {
    data,
    filtered,
    stats,
    loading,
    error,
    filters,
    setFilters,
    resetFilters,
    reload: load,
  };
}
