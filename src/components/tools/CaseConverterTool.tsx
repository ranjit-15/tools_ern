"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const CASES = ["UPPERCASE", "lowercase", "Title Case", "Sentence case", "aLtErNaTiNg"] as const;

function toTitleCase(value: string) {
  return value.toLocaleLowerCase().replace(/(^|\s)\p{L}/gu, (match) => match.toLocaleUpperCase());
}

function toSentenceCase(value: string) {
  return value.toLocaleLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_match, prefix: string, letter: string) => prefix + letter.toLocaleUpperCase());
}

export function CaseConverterTool() {
  const [input, setInput] = useState("");
  const [selectedCase, setSelectedCase] = useState<(typeof CASES)[number]>("UPPERCASE");
  const [copied, setCopied] = useState(false);
  const output = selectedCase === "UPPERCASE" ? input.toLocaleUpperCase()
    : selectedCase === "lowercase" ? input.toLocaleLowerCase()
    : selectedCase === "Title Case" ? toTitleCase(input)
    : selectedCase === "Sentence case" ? toSentenceCase(input)
    : Array.from(input).map((char, index) => index % 2 ? char.toLocaleLowerCase() : char.toLocaleUpperCase()).join("");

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
      <label htmlFor="case-input" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">Your text</label>
      <textarea id="case-input" value={input} onChange={(event) => setInput(event.target.value)} rows={5} placeholder="Type or paste text to change its capitalization…" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose text case">
        {CASES.map((caseName) => <button key={caseName} type="button" onClick={() => setSelectedCase(caseName)} aria-pressed={selectedCase === caseName} className={`rounded-lg px-3 py-2 text-sm font-semibold ${selectedCase === caseName ? "bg-indigo-600 text-white" : "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"}`}>{caseName}</button>)}
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Result</div>
        <p className="min-h-12 whitespace-pre-wrap break-words text-sm text-slate-900 dark:text-white">{output || "Your converted text will appear here."}</p>
      </div>
      <button type="button" onClick={copyOutput} disabled={!output} className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-50">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? "Copied" : "Copy result"}</button>
    </div>
  );
}
