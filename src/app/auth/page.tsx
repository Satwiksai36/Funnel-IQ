"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Eye, EyeOff, Loader2, Lock, Mail, Shield } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function AuthPage() {
  const router = useRouter();
  const { setUser } = useStore();
  const [step, setStep] = useState<"login" | "otp">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);

  const otp = otpDigits.join("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setStep("otp"); }, 900);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otpDigits];
    next[index] = value.slice(-1);
    setOtpDigits(next);
    if (value && index < 5) document.getElementById(`otp-${index + 1}`)?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0)
      document.getElementById(`otp-${index - 1}`)?.focus();
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 6) return;
    setIsLoading(true);
    setTimeout(() => {
      setUser({ email, name: email.split("@")[0] });
      router.push("/onboarding");
    }, 900);
  };

  return (
    <div className="min-h-full flex">

      {/* ── Left: Brand Panel ── */}
      <div className="hidden lg:flex lg:w-[48%] relative flex-col items-start justify-center p-14 overflow-hidden shrink-0"
        style={{ background: "linear-gradient(145deg,#06061a 0%,#0d0d2e 40%,#090920 100%)" }}>

        {/* Layered background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[500px] h-[500px] rounded-full opacity-25"
            style={{ background: "radial-gradient(circle,#5b5ef4,transparent 65%)", top: "-20%", left: "-20%" }} />
          <div className="absolute w-96 h-96 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle,#a855f7,transparent 70%)", bottom: "-10%", right: "-10%" }} />
        </div>
        <div className="absolute inset-0 opacity-[0.05]"
          style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "28px 28px" }} />

        {/* Decorative orbit rings */}
        <div className="absolute rounded-full border" style={{ width: "420px", height: "420px", top: "50%", right: "-180px", transform: "translateY(-50%)", borderColor: "rgba(129,140,248,0.15)" }} />
        <div className="absolute rounded-full border" style={{ width: "600px", height: "600px", top: "50%", right: "-240px", transform: "translateY(-50%)", borderColor: "rgba(129,140,248,0.07)" }} />

        {/* ── Floating Stat Cards ── */}
        <div className="absolute right-8 top-24 animate-float z-20" style={{ filter: "drop-shadow(0 8px 32px rgba(91,94,244,0.35))" }}>
          <div style={{ background: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "18px", padding: "18px 22px", minWidth: "165px" }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>ROAS This Month</p>
            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "2.2rem", letterSpacing: "-0.05em", lineHeight: 1, color: "#fff" }}>
              4.2<span style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.5)" }}>x</span>
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "8px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
              <span style={{ color: "#34d399", fontSize: "11px", fontWeight: 600 }}>+0.4 vs last month</span>
            </div>
          </div>
        </div>

        <div className="absolute right-12 animate-float delay-200 z-20" style={{ top: "58%", filter: "drop-shadow(0 8px 32px rgba(52,211,153,0.2))" }}>
          <div style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(20px)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "18px", padding: "16px 20px", minWidth: "175px" }}>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>Leak Stopped</p>
            <p style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "1.9rem", letterSpacing: "-0.05em", lineHeight: 1, color: "#34d399" }}>
              ₹23k<span style={{ fontSize: "1rem", color: "rgba(52,211,153,0.5)", fontWeight: 600 }}>/mo</span>
            </p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "3px", marginTop: "12px", height: "28px" }}>
              {[35, 55, 40, 70, 50, 85, 65].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, borderRadius: "3px", background: i === 5 ? "#34d399" : "rgba(52,211,153,0.22)" }} />
              ))}
            </div>
          </div>
        </div>

        {/* Logo — absolute top-left */}
        <div className="absolute top-10 left-10 z-10">
          <Image src="/assets/logo.png?v=2" alt="FunnelIQ Logo" width={320} height={96} className="w-auto h-[96px] object-contain" priority unoptimized />
        </div>

        {/* Hero text */}
        <div className="relative z-10 space-y-5 max-w-sm">
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "5px 14px", borderRadius: "999px", background: "rgba(91,94,244,0.15)", border: "1px solid rgba(91,94,244,0.3)", color: "rgba(255,255,255,0.65)", fontSize: "11px", fontWeight: 700 }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d399", display: "inline-block", animation: "ping-soft 2s ease-in-out infinite" }} />
            2,400+ solo founders trust FunnelIQ
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 800, fontSize: "2.8rem", lineHeight: 1.08, letterSpacing: "-0.04em", margin: 0 }}>
            <span style={{ color: "#fff" }}>Stop guessing.</span><br />
            <span style={{ background: "linear-gradient(135deg,#818cf8 0%,#c084fc 50%,#f472b6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Start knowing.
            </span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.42)", fontSize: "1rem", lineHeight: 1.7, maxWidth: "320px" }}>
            FunnelIQ shows you exactly where your ad spend is bleeding — so you stop the guesswork and scale what works.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "8px" }}>
            <div style={{ display: "flex" }}>
              {["#6366f1", "#ec4899", "#f59e0b", "#10b981"].map((c, i) => (
                <div key={i} style={{ width: "30px", height: "30px", borderRadius: "50%", border: "2px solid #06061a", background: c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, color: "#fff", marginLeft: i > 0 ? "-8px" : 0, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px" }}>
              Trusted by <span style={{ color: "rgba(255,255,255,0.7)", fontWeight: 700 }}>2,400+</span> founders
            </p>
          </div>
        </div>
      </div>

      {/* ── Right: Form Panel ── */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 min-h-screen">
        {/* Mobile logo */}
        <div className="lg:hidden mb-12 flex items-center justify-center">
          <Image src="/assets/logo.png?v=2" alt="FunnelIQ Logo" width={320} height={96} className="w-auto h-20 object-contain" priority unoptimized />
        </div>

        <div className="w-full max-w-[380px]">
          {step === "login" ? (
            <div className="animate-fade-up">
              {/* Header */}
              <div className="mb-10">
                <h1 className="text-heading text-[1.85rem] font-extrabold text-foreground mb-2.5">
                  Welcome back 👋
                </h1>
                <p className="text-foreground-3 text-sm leading-relaxed">Sign in to your FunnelIQ account to continue.</p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                {/* Email */}
                <div className="space-y-2">
                  <label className="label-caps">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input id="email" type="email" value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@company.com" className="input" required
                      style={{ paddingLeft: "2.75rem" }} />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="label-caps">Password</label>
                    <button type="button" className="text-[11px] font-semibold text-accent hover:text-accent-dark transition-colors">
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input id="password" type={showPassword ? "text" : "password"} value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••" className="input pr-12" required
                      style={{ paddingLeft: "2.75rem" }} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={isLoading || !email || !password}
                  className="btn-primary w-full h-12 flex items-center justify-center gap-2 text-sm mt-2">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign in to FunnelIQ"}
                </button>

                <p className="text-center text-xs text-muted-foreground pt-1">
                  Don&apos;t have an account?{" "}
                  <button type="button" className="font-bold text-accent hover:text-accent-dark transition-colors">
                    Request access →
                  </button>
                </p>
              </form>
            </div>
          ) : (
            <div className="animate-fade-up">
              {/* 2FA header */}
              <div className="flex flex-col items-center text-center mb-8">
                <div className="relative mb-5">
                  <div className="w-16 h-16 bg-accent-light rounded-2xl flex items-center justify-center ring-8 ring-accent-light/40">
                    <Shield className="w-8 h-8 text-accent" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent animate-ping-soft" />
                </div>
                <h1 className="text-heading text-2xl font-extrabold text-foreground mb-1.5">
                  Two-factor verification
                </h1>
                <p className="text-foreground-3 text-sm max-w-xs">
                  We sent a 6-digit code to{" "}
                  <span className="font-semibold text-foreground">{email}</span>
                </p>
              </div>

              <form onSubmit={handleOtpSubmit} className="space-y-6">
                {/* OTP boxes */}
                <div className="flex justify-center gap-2.5">
                  {otpDigits.map((digit, i) => (
                    <input key={i} id={`otp-${i}`} type="text" inputMode="numeric"
                      maxLength={1} value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      onKeyDown={e => handleOtpKeyDown(i, e)}
                      className={`w-11 rounded-xl border-2 text-center text-xl font-bold font-mono outline-none transition-all
                        ${digit ? "border-accent bg-accent-light text-accent shadow-md shadow-accent/10"
                          : "border-card-border bg-surface text-foreground hover:border-accent/40"}
                        focus:border-accent focus:shadow-md focus:shadow-accent/10`}
                      style={{ height: "3.25rem" }}
                    />
                  ))}
                </div>

                <button type="submit" disabled={isLoading || otp.length < 6}
                  className="btn-primary w-full h-12 flex items-center justify-center gap-2 text-sm">
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify & Continue →"}
                </button>

                <div className="flex items-center justify-center gap-5 text-sm">
                  <button type="button" className="text-xs font-semibold text-accent hover:text-accent-dark transition-colors">
                    Resend code
                  </button>
                  <span className="w-px h-4 bg-card-border" />
                  <button type="button"
                    onClick={() => { setStep("login"); setOtpDigits(["", "", "", "", "", ""]); }}
                    className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
                    ← Back to login
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
