import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "critical" | "healthy" | "warning" | "info";
  children: React.ReactNode;
  className?: string;
}

const STYLES: Record<StatusBadgeProps["status"], string> = {
  critical: "bg-critical-bg text-critical-fg border border-critical/20",
  healthy:  "bg-healthy-bg text-healthy-fg border border-healthy/20",
  warning:  "bg-warning-bg text-warning-fg border border-warning/20",
  info:     "bg-accent-light text-accent border border-accent/20",
};

const DOTS: Record<StatusBadgeProps["status"], string> = {
  critical: "bg-critical animate-pulse",
  healthy:  "bg-healthy",
  warning:  "bg-warning",
  info:     "bg-accent",
};

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider",
      STYLES[status],
      className
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", DOTS[status])} />
      {children}
    </span>
  );
}
