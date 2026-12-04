import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for using ${SITE_CONFIG.name} free online image and creator utilities.`,
  alternates: { canonical: "/terms-of-service/" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-400">
          Last updated: December 2026
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing and using {SITE_CONFIG.name}, you agree to comply with
          these Terms of Service and all applicable local and international
          laws.
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          2. Permitted Use &amp; Intellectual Property
        </h2>
        <p>
          All utilities are provided free of charge for personal and commercial
          workflows. You retain full ownership of any files you process locally.
          When using the YouTube Thumbnail Extractor, you are responsible for
          respecting the copyright of the original content creators.
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          3. Disclaimer of Warranties
        </h2>
        <p>
          {SITE_CONFIG.name} is provided &ldquo;as is&rdquo; without warranties
          of any kind. While we strive for 100% accuracy and uptime, we are not
          liable for any data loss or damages resulting from the use of our
          browser-based tools.
        </p>
      </article>
    </div>
  );
}
