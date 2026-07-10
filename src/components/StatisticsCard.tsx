import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface StatisticsCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
  accent?: string;
  loading?: boolean;
  index?: number;
}

export function StatisticsCard({
  label,
  value,
  icon: Icon,
  hint,
  accent = "text-primary bg-primary/10",
  loading,
  index = 0,
}: StatisticsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <Card className="overflow-hidden">
        <CardContent className="flex items-start justify-between gap-4 p-5">
          <div className="min-w-0">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            {loading ? (
              <Skeleton className="mt-2 h-8 w-20" />
            ) : (
              <p className="mt-1.5 text-3xl font-bold tracking-tight">{value}</p>
            )}
            {hint && !loading && (
              <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
            )}
          </div>
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
              accent,
            )}
          >
            <Icon className="h-5 w-5" />
          </span>
        </CardContent>
      </Card>
    </motion.div>
  );
}
