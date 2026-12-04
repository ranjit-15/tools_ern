"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  FileImage,
  Minimize2,
  Maximize2,
  Youtube,
  QrCode,
  Type,
  Search,
  AlignLeft,
  CaseSensitive,
  Code2,
} from "lucide-react";
import { TOOLS, type ToolInfo } from "@/lib/site-config";

const TOOL_ICONS: Record<string, React.ReactNode> = {
  "webp-to-png": <FileImage className="h-5 w-5" />,
  "image-compressor": <Minimize2 className="h-5 w-5" />,
  "image-resizer": <Maximize2 className="h-5 w-5" />,
  "youtube-thumbnail-downloader": <Youtube className="h-5 w-5" />,
  "qr-code-generator": <QrCode className="h-5 w-5" />,
  "fancy-text-generator": <Type className="h-5 w-5" />,
  "word-counter": <AlignLeft className="h-5 w-5" />,
  "case-converter": <CaseSensitive className="h-5 w-5" />,
  "base64-encoder-decoder": <Code2 className="h-5 w-5" />,
};

const CATEGORIES: Array<"All" | ToolInfo["category"]> = [
  "All",
  "Image",
  "Creator",
  "Text",
];

export function HomeToolsGrid() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ToolInfo["category"]>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchesCat = category === "All" || tool.category === category;
      const matchesQuery =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      {/* Search + Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools (e.g., WebP, compress, QR, YouTube)..."
            aria-label="Search tools"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                category === cat
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tool Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          No tools matched &ldquo;{query}&rdquo;. Try clearing your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <a
              key={tool.slug}
              href={tool.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    {TOOL_ICONS[tool.slug]}
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {tool.badge}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {tool.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                <span>Open Tool</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
