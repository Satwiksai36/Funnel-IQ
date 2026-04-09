import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FunnelIQ — Know Where Your Money Leaks",
  description: "Transform complex marketing data into simple, actionable insights. Stop the bleeding, scale what works.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistMono.variable} h-full`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground relative">
        {/* Dot grid */}
        <div className="fixed inset-0 bg-dots opacity-50 pointer-events-none -z-20" />
        {/* Hero top glow */}
        <div className="fixed inset-x-0 top-0 h-96 bg-hero-glow pointer-events-none -z-10" />
        <main className="flex-1 flex flex-col z-10 w-full h-full relative">
          {children}
        </main>
      </body>
    </html>
  );
}
