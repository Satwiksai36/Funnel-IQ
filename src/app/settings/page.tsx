"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { TopBar } from "@/components/TopBar";
import { Bell, Key, Save, Settings, Shield, User } from "lucide-react";

const NAV = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "api", label: "API Keys", icon: Key },
];

export default function SettingsPage() {
  const { user } = useStore();
  const router = useRouter();
  const [active, setActive] = useState("profile");

  useEffect(() => { if (!user) router.push("/auth"); }, [user, router]);
  if (!user) return null;

  return (
    <div className="min-h-full flex flex-col pb-24">
      <TopBar />
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 mt-8 animate-fade-up">

        {/* Header */}
        <div className="mb-8">
          <span className="section-pill mb-3 inline-flex"><Settings className="w-3 h-3" /> Account</span>
          <h1 className="text-heading text-3xl font-extrabold text-foreground">Settings</h1>
          <p className="text-foreground-3 text-sm mt-1">Manage your account and preferences.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Sidebar */}
          <aside className="space-y-1">
            {NAV.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActive(id)}
                className={`w-full flex items-center gap-2.5 text-[13px] font-semibold px-3.5 py-2.5 rounded-xl transition-all ${
                  active === id
                    ? "bg-accent-light text-accent border border-accent-mid shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}>
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </button>
            ))}
          </aside>

          {/* Content */}
          <div className="md:col-span-3">
            {active === "profile" && (
              <div className="card p-8 space-y-8">
                {/* Avatar section */}
                <div className="flex items-center gap-6 pb-6 border-b border-card-border">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-accent to-purple-500 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl shadow-accent/25"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                      {user.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-healthy rounded-full border-2 border-white" />
                  </div>
                  <div>
                    <h3 className="text-heading text-lg font-extrabold text-foreground">{user.name || "User"}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{user.email}</p>
                    <button className="mt-2 text-xs font-bold text-accent hover:text-accent-dark transition-colors">
                      Change avatar →
                    </button>
                  </div>
                </div>

                {/* Form */}
                <div className="grid gap-5 max-w-md">
                  {[
                    { label: "Full Name", type: "text", value: user.name || "", placeholder: "Your name", disabled: false },
                    { label: "Email Address", type: "email", value: user.email, placeholder: "", disabled: true },
                    { label: "Company Name", type: "text", value: "", placeholder: "Acme Corp", disabled: false },
                    { label: "Role", type: "text", value: "", placeholder: "Founder / Growth Lead", disabled: false },
                  ].map(f => (
                    <div key={f.label} className="space-y-1.5">
                      <label className="label-caps">{f.label}</label>
                      <input type={f.type} defaultValue={f.value} placeholder={f.placeholder} disabled={f.disabled}
                        className={`input ${f.disabled ? "opacity-55 cursor-not-allowed bg-muted" : ""}`} />
                      {f.disabled && <p className="text-[11px] text-muted-foreground">Contact support to change your email.</p>}
                    </div>
                  ))}
                </div>

                <button className="btn-primary flex items-center gap-2 px-6 h-11 text-sm rounded-xl">
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            )}

            {active !== "profile" && (
              <div className="card p-14 text-center">
                <div className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-5 border border-card-border">
                  {(() => { const Icon = NAV.find(n => n.id === active)?.icon || Settings; return <Icon className="w-6 h-6 text-muted-foreground" />; })()}
                </div>
                <h3 className="text-heading font-bold text-lg text-foreground">
                  {NAV.find(n => n.id === active)?.label} Settings
                </h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
                  We&apos;re building this section. Check back soon!
                </p>
                <div className="mt-6 inline-flex items-center gap-2 bg-accent-light text-accent text-xs font-bold px-4 py-2 rounded-full border border-accent-mid">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  Coming soon
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
