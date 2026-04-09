import { AlertCircle, CheckCircle2, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeakAlertCardProps {
  status: "critical" | "healthy";
  message: string;
  leakScore?: number;
  amountTarget?: number;
}

export function LeakAlertCard({ status, message, leakScore, amountTarget }: LeakAlertCardProps) {
  const isCritical = status === "critical";

  return (
    <div className={cn(
      "card card-hover relative overflow-hidden p-5 transition-all duration-200",
      isCritical
        ? "border-critical/25 bg-linear-to-br from-critical-bg to-white"
        : "border-healthy/25 bg-linear-to-br from-healthy-bg to-white"
    )}>
      {/* Top accent strip */}
      <div className={cn(
        "absolute top-0 left-0 right-0 h-0.5",
        isCritical ? "bg-critical" : "bg-healthy"
      )} />

      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
          isCritical ? "bg-critical/10 text-critical" : "bg-healthy/10 text-healthy"
        )}>
          {isCritical
            ? <AlertCircle className="w-5 h-5" />
            : <CheckCircle2 className="w-5 h-5" />}
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          {/* Badge */}
          <span className={cn(
            "badge text-[10px]",
            isCritical
              ? "bg-critical/10 text-critical-fg border border-critical/20"
              : "bg-healthy/10 text-healthy-fg border border-healthy/20"
          )}>
            {isCritical ? "⚠ Leak Detected" : "✓ Healthy Stage"}
            {leakScore !== undefined && isCritical && (
              <span className="ml-1 font-bold">{leakScore}%</span>
            )}
          </span>

          <p className="text-sm font-semibold text-foreground leading-snug">{message}</p>

          {amountTarget !== undefined && isCritical && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
              <TrendingDown className="w-3.5 h-3.5 text-critical" />
              Estimated loss:{" "}
              <span className="font-bold text-critical font-mono">
                ₹{amountTarget.toLocaleString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
