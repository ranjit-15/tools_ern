import type { Metadata } from "next";
import { Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with the ${SITE_CONFIG.name} team for feedback, bug reports, or partnership inquiries.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Contact Us
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Have a feature request, found a browser compatibility bug, or want to
          reach out regarding advertising or partnerships? We&apos;d love to hear
          from you.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-5 space-y-2">
            <Mail className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Email Support
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              For general inquiries and support:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-block text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-5 space-y-2">
            <MessageSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Response Time
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              We typically respond to all messages within 24–48 business hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
