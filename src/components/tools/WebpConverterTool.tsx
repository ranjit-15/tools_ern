"use client";

import React, { useState } from "react";
import JSZip from "jszip";
import { Download, Archive, RefreshCw, Trash2, CheckCircle2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  canvasToBlob,
  formatBytes,
  loadImageFromFile,
  replaceFileExtension,
  triggerBlobDownload,
} from "@/lib/file-utils";

type OutputFormat = "png" | "jpeg" | "webp";

interface QueuedFile {
  id: string;
  file: File;
  outputBlob?: Blob;
  outputName?: string;
  error?: string;
}

const FORMAT_META: Record<
  OutputFormat,
  { label: string; mime: string; ext: string }
> = {
  png: { label: "PNG", mime: "image/png", ext: "png" },
  jpeg: { label: "JPG", mime: "image/jpeg", ext: "jpg" },
  webp: { label: "WEBP", mime: "image/webp", ext: "webp" },
};

export function WebpConverterTool() {
  const [items, setItems] = useState<QueuedFile[]>([]);
  const [format, setFormat] = useState<OutputFormat>("png");
  const [quality, setQuality] = useState(90);
  const [processing, setProcessing] = useState(false);

  const handleFilesSelected = (files: File[]) => {
    const newItems: QueuedFile[] = files.map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
      file,
    }));
    setItems((prev) => [...prev, ...newItems]);
  };

  const convertAll = async () => {
    if (items.length === 0) return;
    setProcessing(true);
    const meta = FORMAT_META[format];

    const updated = await Promise.all(
      items.map(async (item): Promise<QueuedFile> => {
        try {
          const img = await loadImageFromFile(item.file);
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("Canvas context unavailable");

          if (format === "jpeg") {
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
          }
          ctx.drawImage(img, 0, 0);

          const blob = await canvasToBlob(
            canvas,
            meta.mime,
            format === "png" ? undefined : quality / 100
          );

          return {
            ...item,
            outputBlob: blob,
            outputName: replaceFileExtension(item.file.name, meta.ext),
            error: undefined,
          };
        } catch (err) {
          return {
            ...item,
            error: err instanceof Error ? err.message : "Conversion failed",
          };
        }
      })
    );

    setItems(updated);
    setProcessing(false);
  };

  const downloadAllZip = async () => {
    const converted = items.filter((i) => i.outputBlob && i.outputName);
    if (converted.length === 0) return;
    const zip = new JSZip();
    converted.forEach((item) => {
      if (item.outputBlob && item.outputName) {
        zip.file(item.outputName, item.outputBlob);
      }
    });
    const zipBlob = await zip.generateAsync({ type: "blob" });
    triggerBlobDownload(zipBlob, `converted-${format}-images.zip`);
  };

  const convertedCount = items.filter((i) => i.outputBlob).length;

  return (
    <div className="space-y-5">
      <FileDropzone
        onFilesSelected={handleFilesSelected}
        title="Drop WebP, PNG, or JPG images here to convert"
        subtitle="Batch conversion supported — select multiple files at once"
      />

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Output Format
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(["png", "jpeg", "webp"] as OutputFormat[]).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  format === fmt
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {FORMAT_META[fmt].label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="webp-quality"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Quality {format === "png" ? "(Lossless PNG)" : `(${quality}%)`}
            </label>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
              {format === "png" ? "100%" : `${quality}%`}
            </span>
          </div>
          <input
            id="webp-quality"
            type="range"
            min={10}
            max={100}
            step={5}
            disabled={format === "png"}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="w-full accent-indigo-600 disabled:opacity-40 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1">
            <span>10% (Smallest)</span>
            <span>100% (Best)</span>
          </div>
        </div>
      </div>

      {/* Primary Action Bar (Two-Step Engagement Flow) */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={convertAll}
          disabled={items.length === 0 || processing}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        >
          <RefreshCw className={`h-4 w-4 ${processing ? "animate-spin" : ""}`} />
          {processing
            ? "Converting..."
            : `Convert ${items.length > 0 ? `${items.length} ` : ""}Images`}
        </button>

        {convertedCount > 0 && (
          <button
            type="button"
            onClick={downloadAllZip}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Archive className="h-4 w-4" />
            Download All as ZIP ({convertedCount})
          </button>
        )}

        {items.length > 0 && (
          <button
            type="button"
            onClick={() => setItems([])}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear All
          </button>
        )}
      </div>

      {/* File List */}
      {items.length > 0 && (
        <ul className="divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-slate-900"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {item.outputName || item.file.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Original: {formatBytes(item.file.size)}
                  {item.outputBlob && (
                    <> &rarr; Converted: {formatBytes(item.outputBlob.size)}</>
                  )}
                </p>
                {item.error && (
                  <p className="text-xs text-red-500 mt-0.5">{item.error}</p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.outputBlob && item.outputName ? (
                  <button
                    type="button"
                    onClick={() =>
                      triggerBlobDownload(item.outputBlob!, item.outputName!)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Ready
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
