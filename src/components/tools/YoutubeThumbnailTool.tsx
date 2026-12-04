"use client";

import React, { useState } from "react";
import { Download, Search, ExternalLink, AlertCircle } from "lucide-react";
import { triggerBlobDownload } from "@/lib/file-utils";

interface ThumbVariant {
  key: string;
  label: string;
  resolution: string;
  url: string;
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(
      trimmed.startsWith("http") ? trimmed : `https://${trimmed}`
    );
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com"
    ) {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

      const parts = url.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        (parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live")
      ) {
        const id = parts[1];
        return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function YoutubeThumbnailTool() {
  const [urlInput, setUrlInput] = useState("");
  const [videoId, setVideoId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYouTubeId(urlInput);
    if (!id) {
      setError(
        "Please enter a valid YouTube URL (watch?v=, youtu.be/, or shorts/)."
      );
      setVideoId(null);
      return;
    }
    setError(null);
    setVideoId(id);
  };

  const variants: ThumbVariant[] = videoId
    ? [
        {
          key: "maxresdefault",
          label: "HD Max Resolution",
          resolution: "1280 × 720",
          url: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
        },
        {
          key: "sddefault",
          label: "SD Standard",
          resolution: "640 × 480",
          url: `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
        },
        {
          key: "hqdefault",
          label: "HQ High Quality",
          resolution: "480 × 360",
          url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        },
      ]
    : [];

  const downloadThumbnail = async (variant: ThumbVariant) => {
    if (!videoId) return;
    setDownloadingKey(variant.key);
    try {
      const res = await fetch(variant.url, { mode: "cors" });
      if (!res.ok) throw new Error("Failed to fetch image");
      const blob = await res.blob();
      triggerBlobDownload(blob, `yt-${videoId}-${variant.key}.jpg`);
    } catch {
      window.open(variant.url, "_blank", "noopener,noreferrer");
    } finally {
      setDownloadingKey(null);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleExtract} className="space-y-3">
        <label
          htmlFor="yt-url-input"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
        >
          Paste YouTube Video or Shorts URL
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="yt-url-input"
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors shrink-0 cursor-pointer"
          >
            <Search className="h-4 w-4" />
            Get Thumbnails
          </button>
        </div>
        {error && (
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </p>
        )}
      </form>

      {variants.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {variants.map((v) => (
            <div
              key={v.key}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 overflow-hidden"
            >
              <div>
                <div className="aspect-video bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <img
                    src={v.url}
                    alt={`${v.label} thumbnail`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {v.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {v.resolution} &middot; JPG
                  </div>
                </div>
              </div>

              <div className="p-3 pt-0 flex gap-2">
                <button
                  type="button"
                  onClick={() => downloadThumbnail(v)}
                  disabled={downloadingKey === v.key}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-2 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  {downloadingKey === v.key ? "Saving..." : "Download"}
                </button>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${v.label} in new tab`}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
