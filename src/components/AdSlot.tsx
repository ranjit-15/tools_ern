"use client";

import React from "react";

export type AdFormat = "top-banner" | "action-native" | "sidebar-box" | "smartlink";

interface AdSlotProps {
  id: string;
  format: AdFormat;
  className?: string;
}

const FORMAT_STYLES: Record<
  AdFormat,
  { container: string; label: string; dimensions: string }
> = {
  "top-banner": {
    container:
      "w-full max-w-[728px] mx-auto min-h-[50px] sm:min-h-[90px] flex items-center justify-center",
    label: "Top Banner Adsterra Slot",
    dimensions: "728x90 Desktop / 320x50 Mobile",
  },
  "action-native": {
    container:
      "w-full min-h-[120px] flex items-center justify-center",
    label: "Native Banner Adsterra Slot",
    dimensions: "Responsive Native Banner",
  },
  "sidebar-box": {
    container:
      "w-full max-w-[300px] mx-auto min-h-[250px] flex items-center justify-center",
    label: "Sidebar Rectangle Adsterra Slot",
    dimensions: "300x250 Medium Rectangle",
  },
  smartlink: {
    container: "w-full min-h-[72px] flex items-center justify-center",
    label: "Adsterra Smartlink",
    dimensions: "Clearly labeled sponsored link",
  },
};

/**
 * Reusable Adsterra placeholder container with strict min-height reservation
 * to prevent Cumulative Layout Shift (CLS).
 *
 * Replace the inner placeholder block with your Adsterra <script> / <ins> tag
 * or inject the script via next/script inside each slot.
 */
export function AdSlot({ id, format, className = "" }: AdSlotProps) {
  const spec = FORMAT_STYLES[format];
  const smartlinkUrl =
    format === "smartlink" ? process.env.NEXT_PUBLIC_ADSTERRA_SMARTLINK_URL : undefined;

  return (
    <aside
      id={`ad-slot-${id}`}
      data-ad-format={format}
      aria-label="Advertisement"
      className={`rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-100/70 dark:bg-slate-900/50 text-center overflow-hidden ${spec.container} ${className}`}
    >
      {/* ============================================================
          ADSTERRA AD CODE PLACEHOLDER: ${id} (${spec.dimensions})
          Paste your Adsterra ${format} script / container code below.
          ============================================================ */}
      {format === "smartlink" && smartlinkUrl ? (
        <a
          href={smartlinkUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="px-4 py-3 text-sm font-semibold text-indigo-700 dark:text-indigo-300 hover:underline"
        >
          Sponsored offer <span className="ml-1 text-[10px] font-normal text-slate-500">Advertisement</span>
        </a>
      ) : (
        <div className="px-4 py-2 text-xs text-slate-500 dark:text-slate-400 select-none">
          <span className="font-semibold uppercase tracking-wider block text-[10px] text-slate-400 dark:text-slate-500">
            Advertisement &middot; {spec.label}
          </span>
          <span className="text-[11px] opacity-80">{spec.dimensions}</span>
        </div>
      )}
    </aside>
  );
}
