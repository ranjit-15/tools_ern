import type { Metadata } from "next";
import { ShieldCheck, Zap, Lock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { HomeToolsGrid } from "@/components/HomeToolsGrid";
import { AdSlot } from "@/components/AdSlot";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Free Online Image & Creator Utilities`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Top Banner Ad */}
      <AdSlot id="home-top-banner" format="top-banner" />

      {/* Hero Section */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-indigo-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/30 p-6 sm:p-10 text-center shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/80 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-4">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>100% Free &middot; No Sign-Up &middot; Zero Server Uploads</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-3xl mx-auto">
          100% Free, Private, Browser-Based Online Tools
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          Your files never leave your device. Convert, compress, resize images,
          extract YouTube thumbnails, generate QR codes, and style text
          instantly inside your browser.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-indigo-500" />
            HTML5 Canvas &amp; Local Processing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-4 w-4 text-amber-500" />
            Instant Results &amp; Batch ZIP
          </span>
        </div>
      </section>

      <AdSlot id="home-mobile-banner" format="mobile-banner" />

      {/* Searchable Tools Grid */}
      <HomeToolsGrid />

      <AdSlot id="home-wide-banner" format="wide-banner" />

      {/* Native Ad Slot */}
      <AdSlot id="home-action-native" format="action-native" />
    </div>
  );
}
