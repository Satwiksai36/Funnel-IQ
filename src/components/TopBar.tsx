"use client";

import Link from "next/link";
import { BarChart2, Bell, Lightbulb, LogOut, Plug, Settings } from "lucide-react";
import { useStore } from "@/store/useStore";
import { useRouter, usePathname } from "next/navigation";

const NAV = [
  { name: "Dashboard",    href: "/",             icon: BarChart2 },
  { name: "Insights",     href: "/insights",     icon: Lightbulb },
  { name: "Integrations", href: "/integrations", icon: Plug },
  { name: "Settings",     href: "/settings",     icon: Settings },
];

export function TopBar() {
  const { user, setUser } = useStore();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-card-border card-glass">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">

        {/* Brand Name */}
        <Link href="/" className="flex items-center group shrink-0">
          <span className="text-heading font-extrabold text-xl tracking-tight text-foreground group-hover:text-accent transition-colors">
            Funnel<span className="text-accent">IQ</span>
          </span>
        </Link>

        {/* Pill Nav */}
        {user && (
          <nav className="hidden md:flex items-center gap-0.5 bg-muted/70 border border-card-border rounded-xl p-1">
            {NAV.map(({ name, href, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link key={name} href={href}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-all
                    ${active ? "nav-pill-active" : "text-muted-foreground hover:text-foreground hover:bg-white/60"}`}>
                  <Icon className="w-3.5 h-3.5" />
                  {name}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right */}
        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <>
              {/* Bell */}
              <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-muted border border-card-border hover:bg-white hover:border-accent/30 transition-all text-muted-foreground hover:text-foreground">
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent" />
              </button>

              {/* Avatar */}
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-accent to-purple-500 flex items-center justify-center text-xs font-extrabold text-white shadow-md shadow-accent/25 cursor-pointer ring-2 ring-white hover:ring-accent/30 transition-all"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                title={user.email}>
                {user.email.charAt(0).toUpperCase()}
              </div>

              {/* Logout */}
              <button onClick={() => { setUser(null); router.push("/auth"); }}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-muted border border-card-border hover:bg-critical-bg hover:border-critical/20 hover:text-critical transition-all text-muted-foreground"
                title="Logout">
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <Link href="/auth"
              className="btn-primary text-[13px] font-bold px-5 py-2 rounded-xl inline-flex items-center">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
