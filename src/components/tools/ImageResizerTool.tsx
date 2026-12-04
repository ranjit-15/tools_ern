"use client";

import React, { useState } from "react";
import { Download, Lock, Unlock, Maximize2 } from "lucide-react";
import { FileDropzone } from "@/components/FileDropzone";
import {
  canvasToBlob,
  formatBytes,
  loadImageFromFile,
  replaceFileExtension,
  triggerBlobDownload,
} from "@/lib/file-utils";

const SOCIAL_PRESETS = [
  { label: "Instagram Post", width: 1080, height: 1080 },
  { label: "YouTube Thumbnail", width: 1280, height: 720 },
  { label: "Twitter / X Header", width: 1500, height: 500 },
  { label: "Favicon 32x32", width: 32, height: 32 },
];

export function ImageResizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [width, setWidth] = useState<number>(1080);
  const [height, setHeight] = useState<number>(1080);
  const [lockAspect, setLockAspect] = useState<boolean>(true);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleFilesSelected = async (files: File[]) => {
    const selected = files[0];
    if (!selected) return;
    setFile(selected);
    setOutputBlob(null);
    setPreviewUrl(null);
    try {
      const img = await loadImageFromFile(selected);
      const w = img.naturalWidth || img.width;
      const h = img.naturalHeight || img.height;
      setOrigDims({ w, h });
      setWidth(w);
      setHeight(h);
    } catch {
      setOrigDims(null);
    }
  };

  const handleWidthChange = (nextW: number) => {
    const cleanW = Math.max(1, nextW || 1);
    setWidth(cleanW);
    if (lockAspect && origDims && origDims.w > 0) {
      setHeight(Math.max(1, Math.round((cleanW * origDims.h) / origDims.w)));
    }
  };

  const handleHeightChange = (nextH: number) => {
    const cleanH = Math.max(1, nextH || 1);
    setHeight(cleanH);
    if (lockAspect && origDims && origDims.h > 0) {
      setWidth(Math.max(1, Math.round((cleanH * origDims.w) / origDims.h)));
    }
  };

  const applyPreset = (w: number, h: number) => {
    setLockAspect(false);
    setWidth(w);
    setHeight(h);
  };

  const resizeImage = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const img = await loadImageFromFile(file);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, width, height);

      const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
      const blob = await canvasToBlob(canvas, mime, 0.92);
      setOutputBlob(blob);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(blob));
    } finally {
      setProcessing(false);
    }
  };

  const downloadResized = () => {
    if (!outputBlob || !file) return;
    const ext = file.type === "image/png" ? "png" : "jpg";
    const name = replaceFileExtension(file.name, ext).replace(
      `.${ext}`,
      `-${width}x${height}.${ext}`
    );
    triggerBlobDownload(outputBlob, name);
  };

  return (
    <div className="space-y-5">
      <FileDropzone
        multiple={false}
        onFilesSelected={handleFilesSelected}
        title={file ? `Selected: ${file.name}` : "Drop an image to resize"}
        subtitle={
          origDims
            ? `Original dimensions: ${origDims.w} × ${origDims.h} px (${formatBytes(
                file?.size || 0
              )})`
            : "Supports PNG, JPG, WebP — exact pixel control"
        }
      />

      {/* One-Click Social Media Presets */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          One-Click Social Presets
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SOCIAL_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p.width, p.height)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:border-indigo-500 p-2.5 text-left transition-colors cursor-pointer"
            >
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                {p.label}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {p.width} &times; {p.height} px
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Width / Height Controls */}
      <div className="flex flex-wrap items-end gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex-1 min-w-[110px]">
          <label
            htmlFor="resize-w"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1"
          >
            Width (px)
          </label>
          <input
            id="resize-w"
            type="number"
            min={1}
            max={10000}
            value={width}
            onChange={(e) => handleWidthChange(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white"
          />
        </div>

        <button
          type="button"
          onClick={() => setLockAspect((v) => !v)}
          title={lockAspect ? "Aspect ratio locked" : "Aspect ratio unlocked"}
          aria-label="Toggle aspect ratio lock"
          className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
            lockAspect
              ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300"
              : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
          }`}
        >
          {lockAspect ? (
            <Lock className="h-3.5 w-3.5" />
          ) : (
            <Unlock className="h-3.5 w-3.5" />
          )}
          {lockAspect ? "Locked" : "Free"}
        </button>

        <div className="flex-1 min-w-[110px]">
          <label
            htmlFor="resize-h"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1"
          >
            Height (px)
          </label>
          <input
            id="resize-h"
            type="number"
            min={1}
            max={10000}
            value={height}
            onChange={(e) => handleHeightChange(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Primary Action + Download */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={resizeImage}
          disabled={!file || processing}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        >
          <Maximize2 className="h-4 w-4" />
          {processing ? "Resizing..." : "Resize Image"}
        </button>

        {outputBlob && (
          <button
            type="button"
            onClick={downloadResized}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Download ({width} &times; {height} &middot;{" "}
            {formatBytes(outputBlob.size)})
          </button>
        )}
      </div>

      {previewUrl && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 text-center">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
            Resized Preview ({width} &times; {height} px)
          </p>
          <img
            src={previewUrl}
            alt="Resized preview"
            className="mx-auto max-h-64 rounded-lg border border-slate-200 dark:border-slate-700 object-contain"
          />
        </div>
      )}
    </div>
  );
}
