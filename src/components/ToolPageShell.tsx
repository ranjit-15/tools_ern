import React from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { AdSlot } from "./AdSlot";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";
import { SITE_CONFIG, TOOLS } from "@/lib/site-config";

export interface ToolSeoContent {
  howToSteps: { title: string; detail: string }[];
  benefits: string[];
  privacyText: string;
  overviewParagraphs: string[];
  faqs: FaqItem[];
}

interface ToolPageShellProps {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  children: React.ReactNode;
  seo: ToolSeoContent;
}

export function ToolPageShell({
  slug,
  title,
  subtitle,
  category,
  children,
  seo,
}: ToolPageShellProps) {
  const pageUrl = `${SITE_CONFIG.url}/${slug}/`;

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: pageUrl,
    description: subtitle,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    browserRequirements: "Requires JavaScript. Runs 100% client-side.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: seo.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const otherTools = TOOLS.filter((t) => t.slug !== slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Slot 1: Top Banner (728x90 Desktop / 320x50 Mobile) */}
      <div className="mb-5">
        <AdSlot id={`${slug}-top-banner`} format="top-banner" />
      </div>

      {/* Above-the-Fold Header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
            <Sparkles className="h-3 w-3" />
            {category} Utility
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3 w-3" />
            100% Client-Side &middot; Private
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      </div>

      <div className="mb-5">
        <AdSlot id={`${slug}-mobile-banner`} format="mobile-banner" />
      </div>

      {/* Main Workspace + Sticky Desktop Sidebar */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px] items-start">
        <div className="min-w-0 space-y-8">
          {/* Interactive Tool Card */}
          <section
            aria-label={`${title} Workspace`}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm"
          >
            {children}
          </section>

          {/* Slot 2: Native Banner directly beneath primary tool action/output */}
          <AdSlot id={`${slug}-action-native`} format="action-native" />
          <AdSlot id={`${slug}-wide-banner`} format="wide-banner" />

          {/* SEO Content Section (300+ words) */}
          <article className="space-y-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8">
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                About {title}
              </h2>
              {seo.overviewParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                How to Use This Tool
              </h2>
              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {seo.howToSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white mb-2">
                      {index + 1}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Key Benefits
                </h2>
                <ul className="space-y-2">
                  {seo.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Privacy &amp; Security Guarantee</span>
                </div>
                <p className="text-xs sm:text-sm text-emerald-900/80 dark:text-emerald-200/80 leading-relaxed">
                  {seo.privacyText}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={seo.faqs} />
            </div>
          </article>
        </div>

        {/* Sticky Desktop Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-20">
          {/* Slot 3: 300x250 Sidebar Rectangle */}
          <AdSlot id={`${slug}-sidebar-box`} format="sidebar-box" />
          <AdSlot id={`${slug}-sidebar-medium`} format="sidebar-medium" />
          <AdSlot id={`${slug}-sidebar-tall`} format="sidebar-tall" />

          {/* Optional clearly labeled publisher Smartlink */}
          <AdSlot id={`${slug}-smartlink`} format="smartlink" />

          {/* Related Tools Widget */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              More Free Tools
            </h3>
            <ul className="space-y-2">
              {otherTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={tool.href}
                    className="group flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 px-3 py-2.5 text-sm hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
                  >
                    <span className="font-medium text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                      {tool.shortTitle}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
