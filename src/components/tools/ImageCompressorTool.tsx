"use client";

import React, { useState } from "react";
import JSZip from "jszip";
import { Archive, Download, Minimize2, Trash2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  canvasToBlob,
  formatBytes,
  loadImageFromFile,
  replaceFileExtension,
  triggerBlobDownload,
} from "@/lib/file-utils";

type PresetKey = "50kb" | "100kb" | "balanced" | "custom";

interface CompressedItem {
  id: string;
  file: File;
  compressedBlob?: Blob;
  outputName?: string;
  savedPercent?: number;
  error?: string;
}

const PRESETS: { key: PresetKey; label: string; desc: string; targetBytes?: number; quality: number }[] = [
  { key: "50kb", label: "Under 50KB", desc: "Forms & avatars", targetBytes: 50 * 1024, quality: 70 },
  { key: "100kb", label: "Under 100KB", desc: "Web & blogs", targetBytes: 100 * 1024, quality: 80 },
  { key: "balanced", label: "Balanced", desc: "80% quality", quality: 80 },
  { key: "custom", label: "Custom", desc: "Manual slider", quality: 75 },
];

export function ImageCompressorTool() {
  const [items, setItems] = useState<CompressedItem[]>([]);
  const [preset, setPreset] = useState<PresetKey>("balanced");
  const [quality, setQuality] = useState(80);
  const [processing, setProcessing] = useState(false);

  const handleFilesSelected = (files: File[]) => {
    const newItems: CompressedItem[] = files.map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
      file,
    }));
    setItems((prev) => [...prev, ...newItems]);
  };

  const selectPreset = (key: PresetKey) => {
    setPreset(key);
    const found = PRESETS.find((p) => p.key === key);
    if (found && key !== "custom") {
      setQuality(found.quality);
    }
  };

  const compressToTarget = async (
    img: HTMLImageElement,
    targetBytes?: number,
    initialQuality = 0.8
  ): Promise<Blob> => {
    const canvas = document.createElement("canvas");
    let width = img.naturalWidth || img.width;
    let height = img.naturalHeight || img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context unavailable");

    const render = async (w: number, h: number, q: number) => {
      canvas.width = w;
      canvas.height = h;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      return canvasToBlob(canvas, "image/jpeg", q);
    };

    if (!targetBytes) {
      return render(width, height, initialQuality);
    }

    // Binary search quality first, then scale down dimensions if still above target
    let low = 0.15;
    let high = 0.92;
    let bestBlob = await render(width, height, 0.5);

    for (let step = 0; step < 6; step++) {
      const mid = (low + high) / 2;
      const candidate = await render(width, height, mid);
      bestBlob = candidate;
      if (candidate.size > targetBytes) {
        high = mid;
      } else {
        low = mid;
      }
    }

    let scale = 0.85;
    while (bestBlob.size > targetBytes && width > 200 && scale >= 0.35) {
      const scaledW = Math.max(160, Math.round(width * scale));
      const scaledH = Math.max(160, Math.round(height * scale));
      bestBlob = await render(scaledW, scaledH, 0.55);
      scale -= 0.15;
    }

    return bestBlob;
  };

  const compressAll = async () => {
    if (items.length === 0) return;
    setProcessing(true);
    const activePreset = PRESETS.find((p) => p.key === preset);

    const updated = await Promise.all(
      items.map(async (item): Promise<CompressedItem> => {
        try {
          const img = await loadImageFromFile(item.file);
          const blob = await compressToTarget(
            img,
            activePreset?.targetBytes,
            quality / 100
          );
          const saved = Math.round(
            ((item.file.size - blob.size) / item.file.size) * 100
          );
          return {
            ...item,
            compressedBlob: blob,
            outputName: replaceFileExtension(item.file.name, "jpg").replace(
              /\.jpg$/,
              "-compressed.jpg"
            ),
            savedPercent: saved,
            error: undefined,
          };
        } catch (err) {
          return {
            ...item,
            error: err instanceof Error ? err.message : "Compression failed",
          };
        }
      })
    );

    setItems(updated);
    setProcessing(false);
  };

  const downloadAllZip = async () => {
    const done = items.filter((i) => i.compressedBlob && i.outputName);
    if (done.length === 0) return;
    const zip = new JSZip();
    done.forEach((item) => {
      if (item.compressedBlob && item.outputName) {
        zip.file(item.outputName, item.compressedBlob);
      }
    });
    const zipBlob = await zip.generateAsync({ type: "blob" });
    triggerBlobDownload(zipBlob, "compressed-images.zip");
  };

  const compressedCount = items.filter((i) => i.compressedBlob).length;

  return (
    <div className="space-y-5">
      <FileDropzone
        onFilesSelected={handleFilesSelected}
        title="Drop images to compress (JPG, PNG, WebP)"
        subtitle="Bulk compression runs locally in your browser with zero quality guesswork"
      />

      {/* Presets & Quality */}
      <div className="space-y-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Target Size Preset
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => selectPreset(p.key)}
                className={`rounded-xl border p-2.5 text-left transition-colors cursor-pointer ${
                  preset === p.key
                    ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <div className="text-xs font-bold">{p.label}</div>
                <div className="text-[11px] opacity-75">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="compress-quality"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Custom Quality Slider
            </label>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {quality}%
            </span>
          </div>
          <input
            id="compress-quality"
            type="range"
            min={10}
            max={95}
            step={5}
            value={quality}
            onChange={(e) => {
              setPreset("custom");
              setQuality(Number(e.target.value));
            }}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={compressAll}
          disabled={items.length === 0 || processing}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        >
          <Minimize2 className="h-4 w-4" />
          {processing ? "Compressing..." : "Compress Now"}
        </button>

        {compressedCount > 0 && (
          <button
            type="button"
            onClick={downloadAllZip}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Archive className="h-4 w-4" />
            Download All ZIP ({compressedCount})
          </button>
        )}

        {items.length > 0 && (
          <button
            type="button"
            onClick={() => setItems([])}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Results List */}
      {items.length > 0 && (
        <ul className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-slate-900"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {item.file.name}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  <span>Original: {formatBytes(item.file.size)}</span>
                  {item.compressedBlob && (
                    <>
                      <span>&rarr;</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {formatBytes(item.compressedBlob.size)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          (item.savedPercent ?? 0) > 0
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {(item.savedPercent ?? 0) >= 0
                          ? `${item.savedPercent}% saved`
                          : `+${Math.abs(item.savedPercent ?? 0)}%`}
                      </span>
                    </>
                  )}
                </div>
                {item.error && (
                  <p className="text-xs text-red-500 mt-0.5">{item.error}</p>
                )}
              </div>

              {item.compressedBlob && item.outputName && (
                <button
                  type="button"
                  onClick={() =>
                    triggerBlobDownload(item.compressedBlob!, item.outputName!)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
