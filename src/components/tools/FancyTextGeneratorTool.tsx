"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, EyeOff, Sparkles } from "lucide-react";

interface FontStyle {
  name: string;
  transform: (input: string) => string;
}

function mapCodePoints(
  text: string,
  upperStart: number,
  lowerStart: number,
  digitStart?: number,
  exceptions: Record<string, string> = {}
): string {
  return Array.from(text)
    .map((ch) => {
      if (exceptions[ch]) return exceptions[ch];
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCodePoint(upperStart + (code - 65));
      }
      if (code >= 97 && code <= 122) {
        return String.fromCodePoint(lowerStart + (code - 97));
      }
      if (digitStart !== undefined && code >= 48 && code <= 57) {
        return String.fromCodePoint(digitStart + (code - 48));
      }
      return ch;
    })
    .join("");
}

function combineMarks(text: string, mark: string): string {
  return Array.from(text)
    .map((ch) => (ch === " " ? ch : ch + mark))
    .join("");
}

const SMALL_CAPS_MAP: Record<string, string> = {
  a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ꜰ", g: "ɢ", h: "ʜ",
  i: "ɪ", j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ",
  q: "ǫ", r: "ʀ", s: "ꜱ", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x",
  y: "ʏ", z: "ᴢ",
};

const FONT_STYLES: FontStyle[] = [
  {
    name: "Bold (Serif)",
    transform: (t) => mapCodePoints(t, 0x1d400, 0x1d41a, 0x1d7ce),
  },
  {
    name: "Bold (Sans-Serif)",
    transform: (t) => mapCodePoints(t, 0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    name: "Italic",
    transform: (t) =>
      mapCodePoints(t, 0x1d434, 0x1d44e, undefined, { h: "ℎ" }),
  },
  {
    name: "Bold Italic",
    transform: (t) => mapCodePoints(t, 0x1d468, 0x1d482),
  },
  {
    name: "Monospace",
    transform: (t) => mapCodePoints(t, 0x1d670, 0x1d68a, 0x1d7f6),
  },
  {
    name: "Cursive / Script",
    transform: (t) =>
      mapCodePoints(t, 0x1d49c, 0x1d4b6, undefined, {
        B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ",
        e: "ℯ", g: "ℊ", o: "ℴ",
      }),
  },
  {
    name: "Bold Cursive",
    transform: (t) => mapCodePoints(t, 0x1d4d0, 0x1d4ea),
  },
  {
    name: "Gothic / Fraktur",
    transform: (t) =>
      mapCodePoints(t, 0x1d504, 0x1d51e, undefined, {
        C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ",
      }),
  },
  {
    name: "Bold Gothic",
    transform: (t) => mapCodePoints(t, 0x1d56c, 0x1d586),
  },
  {
    name: "Double-Struck",
    transform: (t) =>
      mapCodePoints(t, 0x1d538, 0x1d552, 0x1d7d8, {
        C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ",
      }),
  },
  {
    name: "Bubble / Circled",
    transform: (t) =>
      mapCodePoints(t, 0x24b6, 0x24d0, undefined, {
        "0": "⓪", "1": "①", "2": "②", "3": "③", "4": "④",
        "5": "⑤", "6": "⑥", "7": "⑦", "8": "⑧", "9": "⑨",
      }),
  },
  {
    name: "Dark Bubble",
    transform: (t) =>
      Array.from(t)
        .map((ch) => {
          const upper = ch.toUpperCase();
          const code = upper.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            return String.fromCodePoint(0x1f150 + (code - 65));
          }
          return ch;
        })
        .join(""),
  },
  {
    name: "Squared",
    transform: (t) =>
      Array.from(t)
        .map((ch) => {
          const upper = ch.toUpperCase();
          const code = upper.charCodeAt(0);
          if (code >= 65 && code <= 90) {
            return String.fromCodePoint(0x1f130 + (code - 65));
          }
          return ch;
        })
        .join(""),
  },
  {
    name: "Small Caps",
    transform: (t) =>
      Array.from(t)
        .map((ch) => SMALL_CAPS_MAP[ch.toLowerCase()] || ch)
        .join(""),
  },
  {
    name: "Strikethrough",
    transform: (t) => combineMarks(t, "\u0336"),
  },
  {
    name: "Underline",
    transform: (t) => combineMarks(t, "\u0332"),
  },
];

export function FancyTextGeneratorTool() {
  const [input, setInput] = useState("MultieTools Creator Tools 2026");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const styledResults = useMemo(
    () =>
      FONT_STYLES.map((style) => ({
        name: style.name,
        output: style.transform(input || "Type something awesome"),
      })),
    [input]
  );

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="space-y-5">
      {/* Live Input */}
      <div>
        <label
          htmlFor="fancy-text-input"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5"
        >
          Type or Paste Your Text
        </label>
        <textarea
          id="fancy-text-input"
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your bio, username, or caption here..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-base text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      {/* Primary Action Bar + Invisible Character */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 p-4">
        <button
          type="button"
          onClick={() => copyText("invisible-blank", "\u2800")}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors cursor-pointer"
        >
          {copiedKey === "invisible-blank" ? (
            <Check className="h-4 w-4" />
          ) : (
            <EyeOff className="h-4 w-4" />
          )}
          {copiedKey === "invisible-blank"
            ? "Copied Invisible Character!"
            : "Copy Invisible Character (⠀)"}
        </button>

        <button
          type="button"
          onClick={() => copyText("invisible-hangul", "\u3164")}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          {copiedKey === "invisible-hangul" ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          )}
          {copiedKey === "invisible-hangul"
            ? "Copied Blank Space!"
            : "Copy Hangul Blank (ㅤ)"}
        </button>
      </div>

      {/* 16 Unicode Font Styles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {styledResults.map((item) => {
          const isCopied = copiedKey === item.name;
          return (
            <div
              key={item.name}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50 p-3.5 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {item.name}
                </div>
                <div className="mt-1 truncate text-base text-slate-900 dark:text-white">
                  {item.output}
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyText(item.name, item.output)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  isCopied
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-indigo-600 hover:text-white"
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
