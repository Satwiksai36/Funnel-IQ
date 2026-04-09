import { Insight, useStore } from "@/store/useStore";
import { Check, CheckCircle, Play, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const SEVERITY_CONFIG = {
  high: {
    badge: "bg-critical-bg text-critical-fg border border-critical/20",
    dot: "bg-critical",
    label: "High Priority",
    glow: "hover:border-critical/30 hover:shadow-critical/5",
  },
  medium: {
    badge: "bg-warning-bg text-warning-fg border border-warning/20",
    dot: "bg-warning",
    label: "Medium",
    glow: "hover:border-warning/30 hover:shadow-warning/5",
  },
  low: {
    badge: "bg-accent-light text-accent border border-accent/20",
    dot: "bg-accent",
    label: "Low Priority",
    glow: "hover:border-accent/30 hover:shadow-accent/5",
  },
};

export function InsightCard({ insight }: { insight: Insight }) {
  const markInsightDone = useStore((state) => state.markInsightDone);
  const isDone = insight.status === "done";
  const cfg = SEVERITY_CONFIG[insight.severity];

  return (
    <div
      className={cn(
        "card card-hover p-5 transition-all duration-200",
        isDone
          ? "opacity-55 shadow-none border-transparent bg-muted/40"
          : cfg.glow
      )}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left content */}
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Severity dot */}
          <div className={cn("w-2 h-2 rounded-full mt-2 shrink-0", isDone ? "bg-muted-foreground/40" : cfg.dot)} />

          <div className="space-y-2 flex-1 min-w-0">
            {/* Badge */}
            {!isDone ? (
              <span className={cn("badge text-[10px]", cfg.badge)}>
                <Zap className="w-2.5 h-2.5" />
                {cfg.label}
              </span>
            ) : (
              <span className="badge bg-muted text-muted-foreground border border-card-border text-[10px]">
                <CheckCircle className="w-2.5 h-2.5" />
                Completed
              </span>
            )}

            {/* Message */}
            <p className={cn(
              "text-sm font-medium leading-relaxed",
              isDone ? "text-muted-foreground line-through" : "text-foreground"
            )}>
              {insight.message}
            </p>
          </div>
        </div>

        {/* Action button */}
        <button
          onClick={() => !isDone && markInsightDone(insight.id)}
          disabled={isDone}
          className={cn(
            "shrink-0 flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl transition-all",
            isDone
              ? "bg-muted text-muted-foreground cursor-not-allowed border border-card-border"
              : "btn-primary"
          )}
        >
          {isDone ? (
            <><Check className="w-3.5 h-3.5" /> Done</>
          ) : (
            <><Play className="w-3 h-3 fill-current" /> {insight.actionVerb}</>
          )}
        </button>
      </div>
    </div>
  );
}
