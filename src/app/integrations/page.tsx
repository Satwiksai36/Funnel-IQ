"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useStore } from "@/store/useStore";
import { TopBar } from "@/components/TopBar";
import { CheckCircle2, Plug, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

const INTEGRATIONS = [
  { name: "Facebook Ads", tag: "Marketing", img: "/assets/facebook.jpeg", color: "from-blue-500 to-blue-600",   bg: "bg-blue-50",   border: "border-blue-100", status: "connected",    desc: "Sync spend, reach, and impressions." },
  { name: "Google Ads",   tag: "Marketing", img: "/assets/google.jpeg",  color: "from-red-500 to-orange-500",   bg: "bg-red-50",    border: "border-red-100",  status: "connected",    desc: "Track search clicks and conversions." },
  { name: "Stripe",       tag: "Revenue",   img: "/assets/stripe.jpeg",  color: "from-violet-500 to-purple-600",bg: "bg-violet-50", border: "border-violet-100",status: "disconnected", desc: "Map MRR and payments to funnel activity." },
  { name: "Shopify",      tag: "Revenue",   img: "/assets/shopify.jpeg", color: "from-green-500 to-emerald-500", bg: "bg-green-50",  border: "border-green-100", status: "disconnected", desc: "E-commerce revenue and order analytics." },
  { name: "HubSpot",      tag: "CRM",       img: "/assets/hubspot.jpeg", color: "from-orange-400 to-orange-600",bg: "bg-orange-50", border: "border-orange-100",status: "disconnected", desc: "CRM sync for pipeline attribution." },
  { name: "Mixpanel",     tag: "Analytics", img: "/assets/mixpanel.jpeg",color: "from-sky-500 to-blue-600",     bg: "bg-sky-50",    border: "border-sky-100",   status: "disconnected", desc: "Advanced user event analytics." },
  { name: "Slack",        tag: "Alerts",    img: "/assets/slack.jpeg",   color: "from-fuchsia-500 to-pink-500", bg: "bg-fuchsia-50",border: "border-fuchsia-100",status: "disconnected", desc: "Get instant leak-alert notifications." },
  { name: "Notion",       tag: "Workspace", img: "/assets/notion.jpeg",    color: "from-slate-600 to-slate-800",  bg: "bg-slate-50",  border: "border-slate-200",  status: "disconnected", desc: "Push insight reports to your workspace." },
];

const TAG_STYLES: Record<string, string> = {
  Marketing: "bg-blue-50 text-blue-700 border-blue-200",
  Revenue:   "bg-emerald-50 text-emerald-700 border-emerald-200",
  CRM:       "bg-amber-50 text-amber-700 border-amber-200",
  Analytics: "bg-sky-50 text-sky-700 border-sky-200",
  Workspace: "bg-slate-50 text-slate-600 border-slate-200",
  Alerts:    "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
};

const ALL_TAGS = ["All", "Marketing", "Revenue", "CRM", "Analytics", "Workspace", "Alerts"];

export default function IntegrationsPage() {
  const { user } = useStore();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [connected, setConnected] = useState<string[]>(
    INTEGRATIONS.filter(i => i.status === "connected").map(i => i.name)
  );

  useEffect(() => { if (!user) router.push("/auth"); }, [user, router]);
  if (!user) return null;

  const filtered = INTEGRATIONS.filter(i => {
    const matchTag = activeTag === "All" || i.tag === activeTag;
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase());
    return matchTag && matchSearch;
  });

  const toggle = (name: string) =>
    setConnected(p => p.includes(name) ? p.filter(n => n !== name) : [...p, name]);

  return (
    <div className="min-h-full flex flex-col pb-24">
      <TopBar />
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 space-y-8 mt-8 animate-fade-up">

        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div>
            <span className="section-pill mb-3 inline-flex"><Plug className="w-3 h-3" /> Data Sources</span>
            <h1 className="text-heading text-3xl font-extrabold text-foreground tracking-tight">Integrations</h1>
            <p className="text-foreground-3 text-sm mt-1.5">
              Connect your tools to power AI analysis.{" "}
              <span className="font-bold text-foreground">{connected.length}</span> / {INTEGRATIONS.length} connected.
            </p>
          </div>

          {/* Live progress bar */}
          <div className="shrink-0 w-full md:w-56">
            <div className="flex justify-between text-[11px] font-bold mb-1.5">
              <span className="text-muted-foreground">Connection progress</span>
              <span className="text-accent">{Math.round((connected.length / INTEGRATIONS.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden border border-card-border">
              <div className="h-full bg-linear-to-r from-accent to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${(connected.length / INTEGRATIONS.length) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* ── Filter Row ── */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Tag pills */}
          <div className="flex flex-wrap gap-1.5">
            {ALL_TAGS.map(tag => (
              <button key={tag} onClick={() => setActiveTag(tag)}
                className={cn(
                  "text-[11px] font-bold px-3 py-1.5 rounded-full border transition-all",
                  activeTag === tag
                    ? "bg-foreground text-white border-foreground shadow-sm"
                    : "bg-white text-muted-foreground border-card-border hover:border-foreground/20 hover:text-foreground"
                )}>
                {tag}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative sm:ml-auto w-full sm:w-56 shrink-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search…" className="input text-sm pl-9 pr-8 h-9" />
            {search && (
              <button onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* ── Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filtered.map(int => {
              const isConn = connected.includes(int.name);
              return (
                <div key={int.name} className={cn(
                  "card card-hover flex flex-col justify-between p-5 group",
                  isConn ? `${int.border} border-2` : ""
                )}>
                  {/* Icon + badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border overflow-hidden bg-white",
                      int.border
                    )}>
                      <Image src={int.img} alt={int.name} width={56} height={56} className="w-full h-full object-contain p-1" unoptimized />
                    </div>
                    {isConn && (
                      <div className="flex items-center gap-1 text-[10px] font-bold text-healthy-fg bg-healthy-bg border border-healthy/20 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Live
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 mb-4">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-heading text-sm font-bold text-foreground">{int.name}</h3>
                    </div>
                    <span className={cn("badge border text-[9px] mb-2", TAG_STYLES[int.tag])}>{int.tag}</span>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-2">{int.desc}</p>
                  </div>

                  {/* CTA */}
                  <button onClick={() => toggle(int.name)}
                    className={cn(
                      "w-full text-xs font-bold py-2.5 rounded-xl border transition-all flex items-center justify-center gap-1.5",
                      isConn
                        ? "border-critical/20 bg-critical-bg text-critical-fg hover:bg-critical/10"
                        : "btn-primary"
                    )}>
                    {isConn ? <><X className="w-3.5 h-3.5" /> Disconnect</> : <><Plug className="w-3.5 h-3.5" /> Connect</>}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card py-20 text-center border-dashed">
            <Search className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
            <p className="text-heading font-bold text-foreground">No integrations found</p>
            <p className="text-sm text-muted-foreground mt-1">Try a different search or tag.</p>
            <button onClick={() => { setSearch(""); setActiveTag("All"); }}
              className="mt-4 text-xs font-bold text-accent hover:text-accent-dark transition-colors">
              Clear filters →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
