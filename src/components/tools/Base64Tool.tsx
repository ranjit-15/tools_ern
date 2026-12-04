"use client";

import { useState } from "react";
import { Check, Copy, ArrowRightLeft } from "lucide-react";

function encodeUtf8(value: string) {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

function decodeUtf8(value: string) {
  const binary = atob(value.replace(/\s+/gu, ""));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function Base64Tool() {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  let output = "";
  let error = "";

  try {
    if (input) output = mode === "encode" ? encodeUtf8(input) : decodeUtf8(input);
  } catch {
    error = "That is not valid Base64 encoded UTF-8 text.";
  }

  function updateMode(nextMode: "encode" | "decode") {
    setMode(nextMode);
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => updateMode("encode")} aria-pressed={mode === "encode"} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode === "encode" ? "bg-indigo-600 text-white" : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"}`}>Text to Base64</button>
        <button type="button" onClick={() => updateMode("decode")} aria-pressed={mode === "decode"} className={`rounded-lg px-4 py-2 text-sm font-semibold ${mode === "decode" ? "bg-indigo-600 text-white" : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"}`}>Base64 to text</button>
      </div>
      <label htmlFor="base64-input" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">{mode === "encode" ? "Text to encode" : "Base64 to decode"}</label>
      <textarea id="base64-input" value={input} onChange={(event) => setInput(event.target.value)} rows={6} placeholder="Enter text here…" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
      {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{mode === "encode" ? "Base64 result" : "Decoded text"}</div>
        <p className="min-h-12 whitespace-pre-wrap break-all text-sm text-slate-900 dark:text-white">{output || "Result appears here."}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={copyOutput} disabled={!output} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy result"}</button>
        <button type="button" onClick={() => { setMode(mode === "encode" ? "decode" : "encode"); setInput(output); }} disabled={!output} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-50"><ArrowRightLeft className="h-4 w-4" />Use result as input</button>
      </div>
    </div>
  );
}
