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

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Header & Sidebar */}
          <aside className="space-y-8">
            <div>
              <span className="section-pill mb-3 inline-flex"><Settings className="w-3 h-3" /> Account</span>
              <h1 className="text-heading text-3xl font-extrabold text-foreground">Settings</h1>
              <p className="text-foreground-3 text-sm mt-1">Manage your account and preferences.</p>
            </div>

            <div className="space-y-1">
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
            </div>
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

            {active === "notifications" && (
              <div className="card p-8 space-y-8 animate-fade-up">
                <div>
                  <h3 className="text-heading text-lg font-extrabold text-foreground">Notifications</h3>
                  <p className="text-sm text-muted-foreground mt-1">Choose what updates you want to receive.</p>
                </div>
                <div className="space-y-3">
                  {[
                    { id: "em-updates", title: "Daily Summary", desc: "A daily digest of your funnel performance.", default: true },
                    { id: "em-weekly", title: "Weekly Report", desc: "Detailed breakdown of the past 7 days.", default: true },
                    { id: "em-alerts", title: "Conversion Alerts", desc: "Get notified immediately when a high-value conversion occurs.", default: false },
                    { id: "em-news", title: "Product Updates", desc: "News about new features and product changes.", default: true },
                  ].map(notif => (
                    <div key={notif.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4.5 rounded-xl border border-card-border bg-card hover:border-accent-border transition-colors gap-3">
                      <div>
                        <p className="text-sm font-bold text-foreground">{notif.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{notif.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input type="checkbox" className="sr-only peer" defaultChecked={notif.default} />
                        <div className="w-9 h-5 bg-muted peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent border border-card-border overflow-hidden"></div>
                      </label>
                    </div>
                  ))}
                </div>
                <button className="btn-primary flex items-center gap-2 px-6 h-11 text-sm rounded-xl">
                  <Save className="w-4 h-4" /> Save Preferences
                </button>
              </div>
            )}

            {active === "security" && (
              <div className="card p-8 space-y-8 animate-fade-up">
                <div>
                  <h3 className="text-heading text-lg font-extrabold text-foreground">Security</h3>
                  <p className="text-sm text-muted-foreground mt-1">Manage your password and security practices.</p>
                </div>
                <div className="grid gap-5 max-w-md">
                  <div className="space-y-1.5">
                    <label className="label-caps">Current Password</label>
                    <input type="password" placeholder="••••••••" className="input" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="label-caps">New Password</label>
                    <input type="password" placeholder="••••••••" className="input" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="label-caps">Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className="input" />
                  </div>
                </div>
                <button className="btn-primary flex items-center gap-2 px-6 h-11 text-sm rounded-xl">
                  <Shield className="w-4 h-4" /> Update Password
                </button>

                <div className="pt-8 border-t border-card-border">
                  <h4 className="text-sm font-bold text-foreground mb-4">Two-Factor Authentication</h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl border border-card-border bg-muted/40 gap-4">
                    <div>
                      <p className="text-sm font-bold text-foreground">Protect your account</p>
                      <p className="text-xs text-muted-foreground mt-1 max-w-[300px]">Add an extra layer of security to your account by requiring more than just a password to sign in.</p>
                    </div>
                    <button className="px-4 py-2 text-xs font-bold bg-background text-foreground rounded-lg shadow-sm hover:bg-muted transition-colors border border-card-border shrink-0">
                      Enable 2FA
                    </button>
                  </div>
                </div>
              </div>
            )}

            {active === "api" && (
              <div className="card p-8 space-y-8 animate-fade-up">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                   <div>
                    <h3 className="text-heading text-lg font-extrabold text-foreground">API Keys</h3>
                    <p className="text-sm text-muted-foreground mt-1">Manage keys for integrating with external services.</p>
                  </div>
                  <button className="btn-primary px-4 py-2 text-xs h-9 rounded-lg shrink-0">
                    + Generate New Key
                  </button>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: "Production Key", key: "pk_live_8f99...2k3a", created: "Oct 12, 2023", lastUsed: "2 hours ago" },
                    { name: "Development Key", key: "pk_test_a1b2...9z8y", created: "Nov 01, 2023", lastUsed: "Just now" },
                  ].map((apikey, i) => (
                    <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-xl border border-card-border bg-card gap-4 hover:border-accent-border transition-colors group">
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-foreground">{apikey.name}</p>
                          {i === 0 && <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded">Live</span>}
                        </div>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground break-all">
                          <code className="bg-muted px-2 py-1 rounded font-mono text-foreground">{apikey.key}</code>
                          <span className="hidden sm:inline">Created: {apikey.created}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                         <span className="text-xs text-muted-foreground">Last used: {apikey.lastUsed}</span>
                         <div className="flex gap-1.5">
                           <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors border border-transparent hover:border-card-border" title="Copy Key">
                             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                           </button>
                           <button className="p-2 text-destructive/70 hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors border border-transparent hover:border-destructive/20" title="Delete Key">
                             <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 2-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                           </button>
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
