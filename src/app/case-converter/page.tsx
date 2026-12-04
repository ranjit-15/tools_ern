import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { CaseConverterTool } from "@/components/tools/CaseConverterTool";

export const metadata: Metadata = {
  title: "Text Case Converter — Uppercase, Title Case & More",
  description: "Change text to uppercase, lowercase, title case, sentence case, or alternating case in your browser.",
  alternates: { canonical: "/case-converter/" },
};

export default function CaseConverterPage() {
  return <ToolPageShell slug="case-converter" title="Text Case Converter" subtitle="Change capitalization and copy the result in one click." category="Text" seo={{
    overviewParagraphs: ["Convert capitalization for headlines, notes, product names, captions, and other everyday writing. Choose from uppercase, lowercase, title case, sentence case, or alternating case. The result updates immediately while you type, making it easy to compare styles before copying.", "All transformations happen on the text in your current browser tab. The converter is intended for ordinary text and keeps punctuation, spacing, numbers, and symbols in place wherever possible. Title and sentence capitalization follow common English-style conventions."],
    howToSteps: [{ title: "Enter text", detail: "Type or paste the text you want to change." }, { title: "Choose a style", detail: "Select one of five capitalization options to preview the result." }, { title: "Copy the result", detail: "Use Copy result to put the converted text on your clipboard." }],
    benefits: ["Five useful capitalization styles", "Live preview while editing", "One-click clipboard copy"],
    privacyText: "Your input stays in the browser; this tool does not upload your text.",
    faqs: [{ question: "Does title case capitalize every word?", answer: "It capitalizes the first letter of each whitespace-separated word." }, { question: "Can I convert accented letters?", answer: "The tool uses the browser's Unicode-aware case conversion for letters." }, { question: "Does it preserve line breaks?", answer: "Yes. Existing spaces and line breaks are preserved in the result." }],
  }}><CaseConverterTool /></ToolPageShell>;
}
