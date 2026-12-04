import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, TOOLS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name}, our 100% client-side privacy architecture, and our mission to provide fast, free creator utilities.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 space-y-5">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          About {SITE_CONFIG.name}
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          {SITE_CONFIG.name} was built with a simple goal: give designers,
          developers, students, and content creators fast, reliable everyday
          utilities without forced sign-ups, watermarks, or privacy compromises.
        </p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Unlike traditional online converters that upload your images to remote
          servers, every tool on {SITE_CONFIG.name} runs 100% locally inside
          your web browser using modern HTML5 Canvas, FileReader, and Blob APIs.
          Your files never leave your device.
        </p>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white pt-2">
          Our Core Tools
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {TOOLS.map((tool) => (
            <li key={tool.slug}>
              <Link
                href={tool.href}
                className="block rounded-xl border border-slate-200 dark:border-slate-800 p-3 hover:border-indigo-500 transition-colors"
              >
                <span className="font-bold text-slate-900 dark:text-white block">
                  {tool.title}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {tool.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
