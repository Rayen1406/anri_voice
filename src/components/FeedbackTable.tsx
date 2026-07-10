import { useState } from "react";
import { format, parseISO } from "date-fns";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Star, ThumbsDown, ThumbsUp } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/EmptyState";
import { cn } from "@/lib/utils";
import type { Feedback } from "@/types/feedback";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating}/5`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={cn(
            "h-3.5 w-3.5",
            s <= rating
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-muted-foreground/30",
          )}
        />
      ))}
    </span>
  );
}

/** Message cell that expands to show the full comment on demand. */
function MessageCell({ text }: { text: string }) {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > 120 || text.split("\n").length > 2;

  return (
    <div className="max-w-md">
      <p
        dir="auto"
        className={cn("whitespace-pre-wrap text-sm", !expanded && "line-clamp-2")}
      >
        {text}
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-xs font-medium text-primary hover:underline"
        >
          {expanded ? t("common.showLess") : t("common.showMore")}
        </button>
      )}
    </div>
  );
}

export function FeedbackTable({ rows }: { rows: Feedback[] }) {
  const { t } = useTranslation();

  if (rows.length === 0) {
    return (
      <EmptyState
        title={t("admin.dashboard.table.noMatch")}
        description={t("admin.dashboard.table.noMatchDesc")}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="w-[130px]">{t("admin.dashboard.table.date")}</TableHead>
            <TableHead className="w-[120px]">{t("admin.dashboard.table.rating")}</TableHead>
            <TableHead className="w-[130px]">{t("admin.dashboard.table.category")}</TableHead>
            <TableHead className="w-[120px]">{t("admin.dashboard.table.recommend")}</TableHead>
            <TableHead className="min-w-[280px]">{t("admin.dashboard.table.message")}</TableHead>
            <TableHead className="w-[140px]">{t("admin.dashboard.table.nickname")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => (
            <motion.tr
              key={row.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: Math.min(i * 0.02, 0.3) }}
              className="border-b transition-colors hover:bg-muted/40"
            >
              <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                {format(parseISO(row.created_at), "dd MMM yyyy")}
              </TableCell>
              <TableCell>
                <Stars rating={row.rating} />
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{t(`categories.${row.category}`)}</Badge>
              </TableCell>
              <TableCell>
                {row.recommend ? (
                  <Badge variant="success" className="gap-1">
                    <ThumbsUp className="h-3 w-3" /> {t("feedback.yes")}
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="gap-1">
                    <ThumbsDown className="h-3 w-3" /> {t("feedback.no")}
                  </Badge>
                )}
              </TableCell>
              <TableCell className="align-top">
                <MessageCell text={row.message} />
              </TableCell>
              <TableCell className="align-top text-sm text-muted-foreground">
                <span dir="auto">{row.nickname || "—"}</span>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
