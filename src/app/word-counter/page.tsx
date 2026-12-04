import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { WordCounterTool } from "@/components/tools/WordCounterTool";

export const metadata: Metadata = {
  title: "Word & Character Counter — Free Online Tool",
  description: "Count words, characters, sentences, and reading time instantly in your browser.",
  alternates: { canonical: "/word-counter/" },
};

export default function WordCounterPage() {
  return <ToolPageShell slug="word-counter" title="Word & Character Counter" subtitle="Count words, characters, sentences, and estimated reading time as you type." category="Text" seo={{
    overviewParagraphs: ["Use the live word counter to prepare articles, essays, social posts, emails, and application responses. Counts update as you type or paste, so you can quickly meet a word or character limit without sending text to a server.", "The counter reports words, total characters, characters without whitespace, sentence count, and an approximate reading time based on 200 words per minute. Punctuation and international letters are retained in the input; the word total is split on whitespace for a simple, predictable count."],
    howToSteps: [{ title: "Enter text", detail: "Type or paste text into the editor." }, { title: "Review counts", detail: "See word, character, sentence, and reading-time estimates update immediately." }, { title: "Revise", detail: "Edit your text or clear the editor and start again." }],
    benefits: ["Live counts with no submit step", "Separate character count with and without spaces", "Useful sentence and reading-time estimates"],
    privacyText: "Text is processed in the current browser tab and is not uploaded by this tool.",
    faqs: [{ question: "How are words counted?", answer: "Words are separated by whitespace, which provides a consistent count for ordinary prose." }, { question: "Is reading time exact?", answer: "No. It is an estimate based on 200 words per minute." }, { question: "Is my text uploaded?", answer: "No. The counter runs locally in your browser." }],
  }}><WordCounterTool /></ToolPageShell>;
}
