"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useStore } from "@/store/useStore";
import { Check, ChevronRight, Loader2, BarChart2, Store, Briefcase, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const BIZ = [
  { id: "saas", label: "SaaS / Software", icon: BarChart2, desc: "Subscription software product", bg: "bg-indigo-50", border: "border-indigo-200", iconColor: "text-indigo-600", activeBg: "bg-indigo-100" },
  { id: "d2c", label: "E-commerce / D2C", icon: Store, desc: "Direct to consumer product sales", bg: "bg-pink-50", border: "border-pink-200", iconColor: "text-pink-600", activeBg: "bg-pink-100" },
  { id: "services", label: "Agency / Services", icon: Briefcase, desc: "Client-based consulting or services", bg: "bg-amber-50", border: "border-amber-200", iconColor: "text-amber-600", activeBg: "bg-amber-100" },
];

const SOURCES = [
  { id: "meta", label: "Meta Ads", img: "/assets/facebook.jpeg", bg: "bg-blue-50", border: "border-blue-200" },
  { id: "google", label: "Google Ads", img: "/assets/google.jpeg", bg: "bg-red-50", border: "border-red-200" },
  { id: "stripe", label: "Stripe", img: "/assets/stripe.jpeg", bg: "bg-violet-50", border: "border-violet-200" },
  { id: "hubspot", label: "HubSpot", img: "/assets/hubspot.jpeg", bg: "bg-orange-50", border: "border-orange-200" },
  { id: "shopify", label: "Shopify", img: "/assets/shopify.jpeg", bg: "bg-green-50", border: "border-green-200" },
  { id: "ga4", label: "GA4", img: "/assets/ga4.jpeg", bg: "bg-sky-50", border: "border-sky-200" },
];

const STEPS = ["Business", "Connect", "Launch"];

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useStore();
  const [step, setStep] = useState(1);
  const [biz, setBiz] = useState<string | null>(null);
  const [srcs, setSrcs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (!user) router.push("/auth"); }, [user, router]);
  if (!user) return null;

  const goNext = () => {
    if (step === 3) { setLoading(true); setTimeout(() => router.push("/"), 1500); return; }
    setStep(s => s + 1);
  };
  const toggle = (id: string) =>
    setSrcs(p => p.includes(id) ? p.filter(s => s !== id) : [...p, id]);

  return (
    <div className="min-h-full flex flex-col bg-background">
      {/* Top nav */}
      <div className="border-b border-card-border card-glass sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-heading font-extrabold text-xl tracking-tight text-foreground">
              Funnel<span className="text-accent">IQ</span>
            </span>
          </div>

          {/* Step dots */}
          <div className="flex items-center gap-2">
            {STEPS.map((label, i) => {
              const idx = i + 1;
              const done = idx < step, active = idx === step;
              return (
                <div key={label} className="flex items-center gap-1.5">
                  <div className={cn(
                    "w-7 h-7 rounded-full text-[11px] font-extrabold flex items-center justify-center transition-all",
                    done ? "bg-accent text-white shadow-sm shadow-accent/30" :
                      active ? "bg-accent-light text-accent border-2 border-accent" :
                        "bg-muted text-muted-foreground border border-card-border"
                  )}>
                    {done ? <Check className="w-3.5 h-3.5" /> : idx}
                  </div>
                  <span className={cn("text-[11px] font-bold hidden sm:inline", active ? "text-accent" : "text-muted-foreground")}>{label}</span>
                  {i < STEPS.length - 1 && <div className={cn("w-8 h-px", done ? "bg-accent" : "bg-card-border")} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <main className="flex-1 flex items-center justify-center px-6 py-14">
        <div className="w-full max-w-lg">

          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-7 animate-fade-up">
              <div>
                <span className="section-pill mb-3 inline-flex">Step 1 of 3</span>
                <h1 className="text-heading text-3xl font-extrabold text-foreground">How do you make money?</h1>
                <p className="text-foreground-3 text-sm mt-2">Select your model so we can configure the right funnel template.</p>
              </div>
              <div className="space-y-3">
                {BIZ.map(b => {
                  const sel = biz === b.id;
                  const Icon = b.icon;
                  return (
                    <button key={b.id} onClick={() => setBiz(b.id)}
                      className={cn(
                        "w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all",
                        sel ? `${b.activeBg} ${b.border} shadow-md` : "border-card-border bg-white hover:border-foreground/20 hover:shadow-sm"
                      )}>
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center border", b.bg, b.border)}>
                        <Icon className={cn("w-5 h-5", sel ? b.iconColor : "text-foreground-3")} />
                      </div>
                      <div className="flex-1">
                        <p className={cn("text-heading text-sm font-extrabold", sel ? b.iconColor : "text-foreground")}>{b.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{b.desc}</p>
                      </div>
                      <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
                        sel ? "border-accent bg-accent" : "border-card-border")}>
                        {sel && <Check className="w-3 h-3 text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
              <button onClick={goNext} disabled={!biz}
                className="btn-primary w-full h-12 flex items-center justify-center gap-2 text-sm rounded-xl">
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-7 animate-fade-up">
              <div>
                <span className="section-pill mb-3 inline-flex">Step 2 of 3</span>
                <h1 className="text-heading text-3xl font-extrabold text-foreground">Connect your data</h1>
                <p className="text-foreground-3 text-sm mt-2">Select every tool you use today — you can add more later.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SOURCES.map(s => {
                  const sel = srcs.includes(s.id);
                  return (
                    <button key={s.id} onClick={() => toggle(s.id)}
                      className={cn(
                        "relative flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all",
                        sel ? `${s.bg} ${s.border} shadow-md` : "border-card-border bg-white hover:border-foreground/20 hover:bg-muted/30"
                      )}>
                      {sel && (
                        <div className="absolute top-2.5 right-2.5 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg p-0.5 shadow-sm border border-black/5">
                        <Image src={s.img} alt={s.label} width={40} height={40} className="w-full h-full object-contain mix-blend-multiply" unoptimized />
                      </div>
                      <span className="text-heading text-[11px] font-bold text-foreground text-center">{s.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-ghost px-5 h-12 rounded-xl text-sm">← Back</button>
                <button onClick={goNext} disabled={srcs.length === 0}
                  className="btn-primary flex-1 h-12 flex items-center justify-center gap-2 text-sm rounded-xl">
                  Continue <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="flex flex-col items-center text-center space-y-7 animate-scale-in">
              <div className="relative animate-float">
                <div className="w-24 h-24 rounded-3xl bg-linear-to-br from-accent to-purple-500 flex items-center justify-center shadow-2xl shadow-accent/30">
                  {loading ? <Loader2 className="w-10 h-10 text-white animate-spin" /> : <Sparkles className="w-10 h-10 text-white" />}
                </div>
                {!loading && <div className="absolute inset-0 bg-accent blur-3xl opacity-20 -z-10 rounded-full" />}
              </div>

              <div className="space-y-2">
                <h1 className="text-heading text-3xl font-extrabold text-foreground">
                  {loading ? "Building your dashboard…" : "You're all set! 🎉"}
                </h1>
                <p className="text-foreground-3 text-sm max-w-sm mx-auto leading-relaxed">
                  {loading ? "Pulling data, detecting drop-offs, and finding your biggest leaks." : "Your personalised funnel view is ready. Time to stop the bleeding."}
                </p>
              </div>

              {!loading && (
                <>
                  <div className="flex flex-wrap justify-center gap-2">
                    {srcs.map(id => {
                      const s = SOURCES.find(x => x.id === id);
                      return s ? (
                        <span key={id} className={cn("badge border text-[10px] flex items-center gap-1.5", s.bg, s.border)}>
                          <Image src={s.img} alt={s.label} width={14} height={14} className="object-contain" unoptimized />
                          {s.label}
                        </span>
                      ) : null;
                    })}
                  </div>
                  <button onClick={goNext}
                    className="btn-primary w-full max-w-xs h-12 flex items-center justify-center gap-2 text-sm rounded-xl shadow-lg shadow-accent/25">
                    Go to Dashboard <ChevronRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => setStep(2)} className="text-xs font-semibold text-muted-foreground hover:text-accent transition-colors">
                    ← Edit selections
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
