import type { Metadata } from "next";
import { ToolPageShell } from "@/components/ToolPageShell";
import { Base64Tool } from "@/components/tools/Base64Tool";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder — Free Browser Tool",
  description: "Encode Unicode text to Base64 or decode Base64 to readable text locally in your browser.",
  alternates: { canonical: "/base64-encoder-decoder/" },
};

export default function Base64Page() {
  return <ToolPageShell slug="base64-encoder-decoder" title="Base64 Encoder & Decoder" subtitle="Encode text to Base64 or decode a Base64 string locally in your browser." category="Creator" seo={{
    overviewParagraphs: ["Convert plain text to and from Base64 for development, debugging, data exchange, and learning. Select an operation, enter text, and view the result immediately. UTF-8 encoding allows common non-English letters and emoji to round-trip correctly.", "Base64 is an encoding format, not encryption. It does not protect secrets or make sensitive information private. Avoid putting passwords, access tokens, or confidential data into any online tool, and do not treat encoded text as secure."],
    howToSteps: [{ title: "Choose a direction", detail: "Select Text to Base64 or Base64 to text." }, { title: "Enter your value", detail: "Paste text or an encoded string into the input field." }, { title: "Copy or reuse", detail: "Copy the output or move it into the input for the reverse operation." }],
    benefits: ["UTF-8-aware Unicode support", "Encode and decode in one place", "Input is processed locally"],
    privacyText: "Conversion uses browser APIs and does not upload your input. Base64 is not encryption, so never use it to conceal secrets.",
    faqs: [{ question: "Is Base64 encryption?", answer: "No. Base64 is reversible encoding and offers no confidentiality." }, { question: "Does it support emoji?", answer: "Yes. The encoder first converts text to UTF-8 bytes." }, { question: "Why can decoding fail?", answer: "The input may not be valid Base64 or may not decode to valid UTF-8 text." }],
  }}><Base64Tool /></ToolPageShell>;
}
