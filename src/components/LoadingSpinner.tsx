import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  className?: string;
  label?: string;
  fullscreen?: boolean;
}

export function LoadingSpinner({
  className,
  label,
  fullscreen,
}: LoadingSpinnerProps) {
  const spinner = (
    <div
      className="flex flex-col items-center gap-3 text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      <Loader2 className={cn("h-6 w-6 animate-spin text-primary", className)} />
      {label && <span className="text-sm">{label}</span>}
      <span className="sr-only">Loading</span>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center">
        {spinner}
      </div>
    );
  }
  return spinner;
}
