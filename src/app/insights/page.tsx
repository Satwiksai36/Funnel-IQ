"use client";

import { useStore } from "@/store/useStore";
import { TopBar } from "@/components/TopBar";
import { InsightCard } from "@/components/InsightCard";
import { ArrowLeft, Filter, Lightbulb, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const STATUS_FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "done", label: "Completed" },
] as const;

const SEV_FILTERS = [
  { key: "all",    label: "All" },
  { key: "high",   label: "🔴 High" },
  { key: "medium", label: "🟡 Medium" },
  { key: "low",    label: "🔵 Low" },
] as const;

export default function InsightsPage() {
  const { insights, user } = useStore();
  const router = useRouter();
  const [status, setStatus] = useState<"all"|"pending"|"done">("all");
  const [sev, setSev] = useState<"all"|"high"|"medium"|"low">("all");

  useEffect(() => { if (!user) router.push("/auth"); }, [user, router]);
  if (!user) return null;

  const filtered = insights.filter(i =>
    (status === "all" || i.status === status) &&
    (sev === "all" || i.severity === sev)
  );

  const pending = insights.filter(i => i.status === "pending").length;
  const done    = insights.filter(i => i.status === "done").length;

  return (
    <div className="min-h-full flex flex-col pb-24">
      <TopBar />
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 mt-8 space-y-7 animate-fade-up">

        {/* Back */}
        <Link href="/"
          className="inline-flex items-center gap-2 text-[12px] font-bold text-muted-foreground hover:text-accent transition-colors group">
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <span className="section-pill mb-3 inline-flex"><Lightbulb className="w-3 h-3" /> AI Intelligence</span>
            <h1 className="text-heading text-3xl font-extrabold text-foreground">Insight History</h1>
            <p className="text-foreground-3 text-sm mt-1.5">All detected money leaks and optimisation opportunities.</p>
          </div>

          {/* Count pills */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-2 bg-warning-bg border border-warning/20 rounded-xl px-3.5 py-2">
              <span className="w-2 h-2 rounded-full bg-warning animate-ping-soft" />
              <span className="text-[12px] font-bold text-warning-fg">{pending} pending</span>
            </div>
            <div className="flex items-center gap-2 bg-healthy-bg border border-healthy/20 rounded-xl px-3.5 py-2">
              <span className="w-2 h-2 rounded-full bg-healthy" />
              <span className="text-[12px] font-bold text-healthy-fg">{done} done</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          {/* Status toggle */}
          <div className="flex items-center gap-1 bg-muted border border-card-border rounded-xl p-1">
            {STATUS_FILTERS.map(f => (
              <button key={f.key} onClick={() => setStatus(f.key)}
                className={cn(
                  "px-4 py-1.5 text-[12px] font-bold rounded-lg transition-all",
                  status === f.key ? "nav-pill-active" : "text-muted-foreground hover:text-foreground"
                )}>
                {f.label}
              </button>
            ))}
          </div>

          {/* Severity */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <div className="flex items-center gap-1">
              {SEV_FILTERS.map(f => (
                <button key={f.key} onClick={() => setSev(f.key)}
                  className={cn(
                    "px-3 py-1.5 text-[11px] font-bold rounded-lg border transition-all",
                    sev === f.key
                      ? "bg-accent text-white border-accent shadow-sm"
                      : "bg-white border-card-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
                  )}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-3">
          {filtered.length > 0 ? filtered.map(i => <InsightCard key={i.id} insight={i} />) : (
            <div className="card py-20 text-center border-dashed">
              <Filter className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-heading font-bold text-foreground">No insights found</h3>
              <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters.</p>
              <button onClick={() => { setStatus("all"); setSev("all"); }}
                className="mt-4 text-xs font-bold text-accent hover:text-accent-dark transition-colors">
                Clear filters →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
