"use client";

import { useStore } from "@/store/useStore";
import { TopBar } from "@/components/TopBar";
import { FunnelCard } from "@/components/FunnelCard";
import { LeakAlertCard } from "@/components/LeakAlertCard";
import { InsightCard } from "@/components/InsightCard";
import { ActionNoteInput } from "@/components/ActionNoteInput";

import { ArrowUpRight, Clock, IndianRupee, TrendingDown, TrendingUp, Users, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

function formatTimeAgo(dateString: string) {
  const date = new Date(dateString);
  const diffInMinutes = Math.floor((Date.now() - date.getTime()) / 60000);
  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const h = Math.floor(diffInMinutes / 60);
  return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
}

const KPI_CONFIG = [
  { label: "Total Revenue", key: "revenue", prefix: "₹", icon: IndianRupee, change: "+12.4%", up: true,  color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100/80", glow: "shadow-emerald-100" },
  { label: "Conversions",   key: "conversions", prefix: "", icon: TrendingUp,   change: "+8.1%",  up: true,  color: "text-indigo-600",  bg: "bg-indigo-50",  border: "border-indigo-100/80",  glow: "shadow-indigo-100" },
  { label: "Total Visitors",key: "visitors", prefix: "",  icon: Users,         change: "-3.2%",  up: false, color: "text-violet-600",  bg: "bg-violet-50",  border: "border-violet-100/80",  glow: "shadow-violet-100" },
  { label: "Ad Spend",      key: "spend",    prefix: "₹", icon: Zap,           change: "+5.0%",  up: false, color: "text-amber-600",   bg: "bg-amber-50",   border: "border-amber-100/80",   glow: "shadow-amber-100" },
] as const;

export default function DashboardPage() {
  const { funnelData, insights, notes, user } = useStore();
  const router = useRouter();

  useEffect(() => { if (!user) router.push("/auth"); }, [user, router]);
  if (!user) return null;

  const firstName = (user.name || user.email.split("@")[0]);
  const capitalized = firstName.charAt(0).toUpperCase() + firstName.slice(1);

  return (
    <div className="min-h-full flex flex-col pb-24">
      <TopBar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 space-y-10">

        {/* ── Hero Banner ── */}
        <section className="relative mt-8 rounded-3xl overflow-hidden bg-[#07071a] p-8 md:p-10 animate-fade-up">
          {/* Background glows */}
          <div className="absolute inset-0 opacity-50"
            style={{ background: "radial-gradient(ellipse 60% 80% at 0% 50%, rgba(91,94,244,0.5) 0%, transparent 60%)" }} />
          <div className="absolute inset-0 bg-grid opacity-8" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="section-pill bg-white/10 border-white/20 text-white/70 text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping-soft" />
                Live · Last 30 days
              </p>
              <h1 className="text-heading text-3xl md:text-4xl font-extrabold text-white leading-tight">
                Good morning, {capitalized} 👋
              </h1>
              <p className="text-white/50 text-sm">Here&apos;s what your funnel is doing right now.</p>
            </div>

            {/* Mini ROAS display */}
            <div className="flex items-center gap-4">
              <div className="bg-white/8 border border-white/12 rounded-2xl px-5 py-4 text-white">
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">ROAS</p>
                <p className="stat-number text-3xl text-white">
                  {(funnelData.revenue / funnelData.spend).toFixed(1)}
                  <span className="text-lg text-white/60">x</span>
                </p>
                <p className="text-xs text-emerald-400 font-semibold mt-0.5">+0.4 vs last month</p>
              </div>
              <div className="bg-white/8 border border-white/12 rounded-2xl px-5 py-4 text-white">
                <p className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">Net Profit</p>
                <p className="stat-number text-3xl text-emerald-400">
                  ₹{((funnelData.revenue - funnelData.spend) / 1000).toFixed(0)}k
                </p>
                <p className="text-xs text-white/40 font-medium mt-0.5">After ad spend</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── KPI Cards ── */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up delay-100">
          {KPI_CONFIG.map((kpi) => {
            const Icon = kpi.icon;
            const rawVal = funnelData[kpi.key];
            const display = kpi.prefix + Number(rawVal).toLocaleString();
            return (
              <div key={kpi.label} className={`card card-hover border ${kpi.border} p-5`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.bg}`}>
                    <Icon className={`w-5 h-5 ${kpi.color}`} />
                  </div>
                  <span className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full
                    ${kpi.up ? "text-healthy-fg bg-healthy-bg" : "text-critical-fg bg-critical-bg"}`}>
                    {kpi.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {kpi.change}
                  </span>
                </div>
                <p className="label-caps mb-1">{kpi.label}</p>
                <p className="stat-number text-2xl text-foreground">{display}</p>
              </div>
            );
          })}
        </section>

        {/* ── Funnel ── */}
        <section className="animate-fade-up delay-150">
          <FunnelCard data={funnelData} />
        </section>

        {/* ── Leak Alerts ── */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-up delay-200">
          <LeakAlertCard status="critical" message="You're losing momentum at the Lead stage" leakScore={72} amountTarget={12000} />
          <LeakAlertCard status="healthy" message="Visitor-to-Lead conversion rate is above target." />
        </section>

        <hr className="divider" />

        {/* ── Insights + Notes ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-up delay-300">

          {/* Insights */}
          <section className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="section-pill mb-2 inline-flex"><Zap className="w-3 h-3" /> AI Actions</span>
                <h2 className="text-heading text-xl font-extrabold text-foreground">Action Items</h2>
              </div>
              <Link href="/insights"
                className="flex items-center gap-1 text-xs font-bold text-accent hover:text-accent-dark transition-colors bg-accent-light px-3 py-1.5 rounded-lg border border-accent-mid">
                View all <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-3">
              {insights.map(i => <InsightCard key={i.id} insight={i} />)}
            </div>
          </section>

          {/* Notes */}
          <section className="space-y-4">
            <div>
              <span className="section-pill mb-2 inline-flex"><Clock className="w-3 h-3" /> Log</span>
              <h2 className="text-heading text-xl font-extrabold text-foreground">Quick Notes</h2>
            </div>
            <ActionNoteInput />
            {notes.length > 0 ? (
              <div className="relative pl-5 space-y-4 before:absolute before:inset-y-0 before:left-[8px] before:w-px before:bg-accent-mid/60">
                {notes.slice().reverse().map(note => (
                  <div key={note.id} className="relative">
                    <span className="absolute -left-[28px] top-2 w-2.5 h-2.5 rounded-full bg-accent ring-4 ring-accent-light" />
                    <div className="card p-4 text-sm">
                      <p className="text-foreground-2 leading-relaxed">{note.text}</p>
                      <div className="flex items-center gap-1.5 mt-2.5 text-xs font-medium text-muted-foreground">
                        <Clock className="w-3 h-3" />{formatTimeAgo(note.createdAt)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card p-8 text-center border-dashed">
                <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-5 h-5 text-muted-foreground/40" />
                </div>
                <p className="text-sm font-semibold text-foreground-3">No notes yet</p>
                <p className="text-xs text-muted-foreground mt-1">Add your first observation above.</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
