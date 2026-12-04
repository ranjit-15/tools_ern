import type { Metadata } from "next";
import { ToolPageShell, type ToolSeoContent } from "@/components/ToolPageShell";
import { FancyTextGeneratorTool } from "@/components/tools/FancyTextGeneratorTool";

export const metadata: Metadata = {
  title: "Stylish Font & Invisible Text Generator — 15+ Unicode Styles",
  description:
    "Convert plain text into 15+ Unicode social media fonts (bold, italic, gothic, bubble, monospace) plus a 1-click invisible character for bios and usernames.",
  alternates: { canonical: "/fancy-text-generator/" },
};

const SEO_CONTENT: ToolSeoContent = {
  overviewParagraphs: [
    "Stand out in crowded social feeds, Discord servers, Instagram bios, TikTok captions, and X/Twitter posts without installing custom font packs. Our Stylish Font & Invisible Text Generator maps standard ASCII letters and numbers to authentic Unicode Mathematical Alphanumeric Symbols and special character blocks.",
    "Because these are real Unicode characters rather than CSS styling, you can copy and paste them directly into almost any app or profile field. Need a clean blank bio, empty Discord name, or spacer line? Use the 1-click Copy Invisible Character button to grab a zero-width/blank Unicode character instantly.",
  ],
  howToSteps: [
    {
      title: "Enter Your Text",
      detail:
        "Type or paste any headline, username, or bio text into the input box above.",
    },
    {
      title: "Browse 16 Live Styles",
      detail:
        "Preview bold, italic, gothic, bubble, cursive, monospace, and small-caps styles instantly.",
    },
    {
      title: "One-Click Copy",
      detail:
        "Click Copy next to any style—or Copy Invisible Character—and paste anywhere.",
    },
  ],
  benefits: [
    "16+ instant Unicode styles including Bold, Gothic, Bubble, Script, and Strikethrough",
    "Dedicated 1-click Copy Invisible Character button for blank bios and spacers",
    "Works across Instagram, TikTok, Discord, X/Twitter, WhatsApp, and YouTube",
    "Zero latency — transforms text locally on every keystroke",
  ],
  privacyText:
    "All text transformations happen purely in your browser's JavaScript engine. Your captions, usernames, and messages are never logged or transmitted.",
  faqs: [
    {
      question: "Why do these fancy fonts work on Instagram and Discord?",
      answer:
        "They aren't traditional font files—they are official Unicode characters from the Mathematical Alphanumeric and Enclosed Alphanumerics blocks, which modern operating systems render natively.",
    },
    {
      question: "What is the Invisible Character used for?",
      answer:
        "The Braille Pattern Blank (⠀) and Hangul Filler (ㅤ) look completely empty to the eye while still counting as valid characters, making them popular for blank usernames, centered bios, and clean line breaks.",
    },
    {
      question: "Why do some symbols look plain if I type punctuation?",
      answer:
        "Unicode only defines styled equivalents for A–Z, a–z, and 0–9 in most font blocks, so spaces and punctuation remain unchanged for readability.",
    },
  ],
};

export default function FancyTextGeneratorPage() {
  return (
    <ToolPageShell
      slug="fancy-text-generator"
      title="Stylish Font & Invisible Text Generator"
      subtitle="Convert plain text into 16+ Unicode social media styles plus 1-click invisible characters."
      category="Text"
      seo={SEO_CONTENT}
    >
      <FancyTextGeneratorTool />
    </ToolPageShell>
  );
}
