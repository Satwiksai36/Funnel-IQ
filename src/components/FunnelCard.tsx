import { cn } from "@/lib/utils";
import { ArrowRight, TrendingDown, TrendingUp } from "lucide-react";
import { FunnelData } from "@/store/useStore";

interface FunnelCardProps { data: FunnelData }

const STAGE_COLORS = [
  { bg: "bg-indigo-50", icon: "text-indigo-500", border: "border-indigo-100" },
  { bg: "bg-violet-50", icon: "text-violet-500", border: "border-violet-100" },
  { bg: "bg-fuchsia-50", icon: "text-fuchsia-500", border: "border-fuchsia-100" },
  { bg: "bg-pink-50", icon: "text-pink-500", border: "border-pink-100" },
  { bg: "bg-emerald-50", icon: "text-emerald-500", border: "border-emerald-100" },
];

export function FunnelCard({ data }: FunnelCardProps) {
  const stages = [
    { label: "Ad Spend", value: `₹${data.spend.toLocaleString()}`, sub: "total invested" },
    { label: "Visitors", value: data.visitors.toLocaleString(), sub: "sessions" },
    { label: "Leads", value: data.leads.toLocaleString(), sub: "captured" },
    { label: "Conversions", value: data.conversions.toLocaleString(), sub: "closed" },
    { label: "Revenue", value: `₹${data.revenue.toLocaleString()}`, sub: "earned" },
  ];

  const getDropOff = (prev: number, curr: number) =>
    prev === 0 ? 0 : Number(((prev - curr) / prev * 100).toFixed(1));

  const dropOffs = [
    null,
    null,
    { val: getDropOff(data.visitors, data.leads), label: "Visitor→Lead" },
    { val: getDropOff(data.leads, data.conversions), label: "Lead→Conv" },
    null,
  ];

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-foreground">Pipeline Health</h3>
          <p className="text-xs text-muted-foreground mt-0.5">End-to-end funnel overview</p>
        </div>
        <span className="badge bg-accent-light text-accent border border-accent/20 text-[10px]">
          Live · Last 30d
        </span>
      </div>

      {/* Desktop: horizontal */}
      <div className="hidden md:flex items-center gap-0 w-full">
        {stages.map((stage, idx) => {
          const cfg = STAGE_COLORS[idx];
          const drop = dropOffs[idx];
          const isCrit = drop && drop.val > 70;

          return (
            <div key={idx} className="flex items-center flex-1">
              {/* Stage card */}
              <div className={cn(
                "flex-1 flex flex-col items-center text-center p-4 rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-md group cursor-default",
                cfg.bg, cfg.border
              )}>
                {/* Drop-off tag ABOVE */}
                {drop && (
                  <div className={cn(
                    "text-[10px] font-semibold mb-2 flex items-center gap-1 px-2 py-0.5 rounded-full border",
                    isCrit
                      ? "text-critical-fg bg-critical-bg border-critical/20"
                      : "text-muted-foreground bg-white border-card-border"
                  )}>
                    <TrendingDown className="w-2.5 h-2.5" />
                    -{drop.val}% drop
                  </div>
                )}

                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">{stage.label}</p>
                <p className={cn("text-xl font-bold font-mono", cfg.icon)}>{stage.value}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{stage.sub}</p>
              </div>

              {/* Arrow connector */}
              {idx < stages.length - 1 && (
                <div className="flex flex-col items-center px-1 shrink-0">
                  <ArrowRight className="w-4 h-4 text-muted-foreground/40" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile: vertical */}
      <div className="flex md:hidden flex-col gap-3">
        {stages.map((stage, idx) => {
          const cfg = STAGE_COLORS[idx];
          const drop = dropOffs[idx];
          const isCrit = drop && drop.val > 70;
          return (
            <div key={idx} className={cn("flex items-center gap-4 p-3 rounded-xl border", cfg.bg, cfg.border)}>
              <div className="flex-1">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{stage.label}</p>
                <p className={cn("text-lg font-bold font-mono", cfg.icon)}>{stage.value}</p>
              </div>
              {drop && (
                <span className={cn(
                  "text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-1",
                  isCrit ? "text-critical bg-critical-bg" : "text-muted-foreground bg-muted"
                )}>
                  <TrendingDown className="w-2.5 h-2.5" />
                  -{drop.val}%
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* ROI Footer */}
      <div className="mt-5 pt-4 border-t border-card-border flex items-center justify-between text-sm">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <TrendingUp className="w-4 h-4 text-healthy" />
          <span>ROAS</span>
        </div>
        <span className="font-bold text-foreground font-mono">
          {(data.revenue / data.spend).toFixed(2)}x
          <span className="ml-2 text-xs font-normal text-healthy">
            ₹{(data.revenue - data.spend).toLocaleString()} net
          </span>
        </span>
      </div>
    </div>
  );
}
