import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  Download,
  MessageSquareText,
  PieChart as PieIcon,
  Search,
  Star,
  ThumbsUp,
  TrendingUp,
  X,
} from "lucide-react";
import { StatisticsCard } from "@/components/StatisticsCard";
import { ChartCard } from "@/components/ChartCard";
import { FeedbackTable } from "@/components/FeedbackTable";
import { CategorySelect } from "@/components/CategorySelect";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFeedback } from "@/hooks/useFeedback";
import { useTheme } from "@/hooks/useTheme";
import { getErrorMessage } from "@/lib/errors";
import { downloadCsv } from "@/utils/csv";
import type { Category, RatingFilter, RecommendFilter } from "@/types/feedback";

const BAR_COLORS = ["#ef4444", "#f97316", "#eab308", "#84cc16", "#22c55e"];
const CATEGORY_COLOR = "#8b5cf6";

export default function AdminDashboard() {
  const { t } = useTranslation();
  const {
    filtered,
    stats,
    loading,
    error,
    filters,
    setFilters,
    resetFilters,
    reload,
  } = useFeedback();
  const { theme } = useTheme();
  const axis = theme === "dark" ? "#94a3b8" : "#64748b";
  const grid = theme === "dark" ? "#1e293b" : "#e2e8f0";

  const tooltipStyle = useMemo(
    () => ({
      background: theme === "dark" ? "#0f172a" : "#ffffff",
      border: `1px solid ${grid}`,
      borderRadius: 12,
      fontSize: 13,
      color: theme === "dark" ? "#f8fafc" : "#0f172a",
    }),
    [theme, grid],
  );

  const hasActiveFilters =
    filters.search !== "" ||
    filters.rating !== "all" ||
    filters.category !== "all" ||
    filters.recommend !== "all" ||
    filters.from !== null ||
    filters.to !== null;

  if (loading) {
    return <LoadingSpinner fullscreen label={t("admin.dashboard.loading")} />;
  }

  if (error) {
    return (
      <div className="container py-16">
        <EmptyState
          icon={X}
          title={t("admin.dashboard.loadError")}
          description={getErrorMessage(error, t)}
          action={
            <Button onClick={() => reload()} variant="outline">
              {t("common.tryAgain")}
            </Button>
          }
        />
      </div>
    );
  }

  const isEmpty = stats.total === 0;

  return (
    <div className="container space-y-8 py-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {t("admin.dashboard.title")}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {t("admin.dashboard.subtitle")}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => downloadCsv(filtered)}
          disabled={filtered.length === 0}
        >
          <Download className="h-4 w-4" />
          {t("admin.dashboard.export")}
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatisticsCard
          index={0}
          label={t("admin.dashboard.stats.total")}
          value={String(stats.total)}
          icon={MessageSquareText}
        />
        <StatisticsCard
          index={1}
          label={t("admin.dashboard.stats.average")}
          value={stats.averageRating.toFixed(1)}
          hint={t("admin.dashboard.stats.averageHint")}
          icon={Star}
          accent="text-amber-500 bg-amber-500/10"
        />
        <StatisticsCard
          index={2}
          label={t("admin.dashboard.stats.recommend")}
          value={`${Math.round(stats.recommendRate)}%`}
          icon={ThumbsUp}
          accent="text-emerald-500 bg-emerald-500/10"
        />
        <StatisticsCard
          index={3}
          label={t("admin.dashboard.stats.thisMonth")}
          value={String(stats.thisMonth)}
          icon={TrendingUp}
          accent="text-primary bg-primary/10"
        />
      </div>

      {isEmpty ? (
        <EmptyState
          icon={MessageSquareText}
          title={t("admin.dashboard.empty.title")}
          description={t("admin.dashboard.empty.desc")}
        />
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            <ChartCard
              title={t("admin.dashboard.charts.ratings")}
              icon={BarChart3}
              description={t("admin.dashboard.charts.ratingsDesc")}
            >
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={stats.ratingDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
                  <XAxis dataKey="rating" stroke={axis} fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke={axis} fontSize={12} allowDecimals={false} tickLine={false} axisLine={false} width={28} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: grid, opacity: 0.35 }} />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {stats.ratingDistribution.map((_, i) => (
                      <Cell key={i} fill={BAR_COLORS[i]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title={t("admin.dashboard.charts.category")}
              icon={PieIcon}
              description={t("admin.dashboard.charts.categoryDesc")}
            >
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={stats.categoryDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
                  <XAxis type="number" stroke={axis} fontSize={12} allowDecimals={false} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="category" stroke={axis} fontSize={11} width={82} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: grid, opacity: 0.35 }} />
                  <Bar dataKey="count" fill={CATEGORY_COLOR} radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title={t("admin.dashboard.charts.monthly")}
              icon={TrendingUp}
              description={t("admin.dashboard.charts.monthlyDesc")}
            >
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={stats.monthlySubmissions}>
                  <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
                  <XAxis dataKey="month" stroke={axis} fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke={axis} fontSize={12} allowDecimals={false} tickLine={false} axisLine={false} width={28} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke={CATEGORY_COLOR}
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: CATEGORY_COLOR }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <Card>
            <CardHeader className="gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="text-base">
                  {t("admin.dashboard.table.title")}
                </CardTitle>
                <span className="text-sm text-muted-foreground">
                  {t("admin.dashboard.table.shown", {
                    shown: filtered.length,
                    total: stats.total,
                  })}
                </span>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={filters.search}
                  onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
                  placeholder={t("admin.dashboard.table.search")}
                  className="ps-9"
                  aria-label={t("admin.dashboard.table.search")}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    {t("admin.dashboard.filters.rating")}
                  </Label>
                  <Select
                    value={filters.rating}
                    onValueChange={(v) => setFilters((f) => ({ ...f, rating: v as RatingFilter }))}
                  >
                    <SelectTrigger aria-label={t("admin.dashboard.filters.rating")}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">
                        {t("admin.dashboard.filters.allRatings")}
                      </SelectItem>
                      {[5, 4, 3, 2, 1].map((r) => (
                        <SelectItem key={r} value={String(r)}>
                          {t(
                            r > 1
                              ? "admin.dashboard.filters.stars"
                              : "admin.dashboard.filters.star",
                            { count: r },
                          )}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    {t("admin.dashboard.filters.category")}
                  </Label>
                  <CategorySelect
                    includeAll
                    value={filters.category === "all" ? undefined : (filters.category as Category)}
                    onChange={(v) =>
                      setFilters((f) => ({ ...f, category: v as Category | "all" }))
                    }
                    placeholder={t("admin.dashboard.filters.allCategories")}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    {t("admin.dashboard.filters.recommend")}
                  </Label>
                  <Select
                    value={filters.recommend}
                    onValueChange={(v) =>
                      setFilters((f) => ({ ...f, recommend: v as RecommendFilter }))
                    }
                  >
                    <SelectTrigger aria-label={t("admin.dashboard.filters.recommend")}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t("admin.dashboard.filters.all")}</SelectItem>
                      <SelectItem value="yes">{t("feedback.yes")}</SelectItem>
                      <SelectItem value="no">{t("feedback.no")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="from" className="text-xs text-muted-foreground">
                    {t("admin.dashboard.filters.from")}
                  </Label>
                  <Input
                    id="from"
                    type="date"
                    value={filters.from ?? ""}
                    onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value || null }))}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="to" className="text-xs text-muted-foreground">
                    {t("admin.dashboard.filters.to")}
                  </Label>
                  <Input
                    id="to"
                    type="date"
                    value={filters.to ?? ""}
                    onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value || null }))}
                  />
                </div>
              </div>

              {hasActiveFilters && (
                <div>
                  <Button variant="ghost" size="sm" onClick={resetFilters}>
                    <X className="h-4 w-4" />
                    {t("common.clearFilters")}
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent>
              <FeedbackTable rows={filtered} />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
