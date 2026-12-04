import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how our client-side architecture protects your files and how advertising cookies work.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-400">
          Last updated: December 2026
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          1. Zero File Uploads (Client-Side Processing)
        </h2>
        <p>
          {SITE_CONFIG.name} processes all images, text, and QR codes strictly
          inside your local web browser. We do not upload, store, view, or share
          any files you select or drop into our tools.
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          2. Local Storage &amp; Preferences
        </h2>
        <p>
          We use your browser&apos;s <code>localStorage</code> solely to remember
          your dark/light theme preference. No personal identifying information
          is collected by our application code.
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          3. Third-Party Advertising (Adsterra)
        </h2>
        <p>
          To keep all tools 100% free, we partner with third-party advertising
          networks such as Adsterra. These partners may use cookies or anonymous
          identifiers to serve relevant advertisements and measure ad
          performance. You can manage or disable cookies through your browser
          settings at any time.
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          4. Website Analytics (Vercel)
        </h2>
        <p>
          We use Vercel Web Analytics to understand aggregate page visits and
          site usage. Analytics requests are handled by Vercel as our hosting
          provider. We do not use this tool to collect the contents of text or
          files entered into the browser-based utilities.
        </p>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          5. Contact
        </h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
