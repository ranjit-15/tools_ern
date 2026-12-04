"use client";

import { useMemo, useState } from "react";

export function WordCounterTool() {
  const [text, setText] = useState("");
  const counts = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/u).length : 0;
    const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]*/gu) ?? []).filter((s) => s.trim()).length : 0;
    return { words, chars: text.length, noSpaces: Array.from(text.replace(/\s/gu, "")).length, sentences };
  }, [text]);

  return (
    <div className="space-y-4">
      <label htmlFor="word-count-input" className="block text-sm font-semibold text-slate-700 dark:text-slate-200">Paste or type your text</label>
      <textarea id="word-count-input" value={text} onChange={(event) => setText(event.target.value)} rows={9} placeholder="Start typing or paste text here…" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-4 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["Words", counts.words], ["Characters", counts.chars], ["Without spaces", counts.noSpaces], ["Sentences", counts.sentences]].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">Reading time: about {Math.max(1, Math.ceil(counts.words / 200))} min{counts.words === 0 ? " (at 200 words per minute)" : ""}. Your text stays in this browser tab.</p>
      <button type="button" onClick={() => setText("")} className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">Clear text</button>
    </div>
  );
}
