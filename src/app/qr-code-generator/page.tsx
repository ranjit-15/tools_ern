import type { Metadata } from "next";
import { ToolPageShell, type ToolSeoContent } from "@/components/ToolPageShell";
import { QrCodeGeneratorTool } from "@/components/tools/QrCodeGeneratorTool";

export const metadata: Metadata = {
  title: "Custom QR Code Generator — Free PNG & SVG Download",
  description:
    "Generate custom-colored QR codes for URLs, plain text, or Wi-Fi networks in real time. Download crisp high-resolution PNG or vector SVG files.",
  alternates: { canonical: "/qr-code-generator/" },
};

const SEO_CONTENT: ToolSeoContent = {
  overviewParagraphs: [
    "QR codes bridge the physical and digital worlds for restaurant menus, event flyers, business cards, product packaging, and guest Wi-Fi access. Our Custom QR Code Generator creates scannable, static QR codes in real time right inside your browser — meaning they never expire and never route through a tracking redirect.",
    "Switch effortlessly between Website URLs, Plain Text, and Wi-Fi Network credentials (WPA/WEP/Open). Customize your foreground and background colors to match your brand palette, pick an export resolution up to 1024x1024 px, and download either a crisp PNG or an infinitely scalable vector SVG.",
  ],
  howToSteps: [
    {
      title: "Choose Content Type",
      detail:
        "Select URL/Link, Plain Text, or Wi-Fi Network and enter your details.",
    },
    {
      title: "Customize Colors & Size",
      detail:
        "Pick foreground/background colors and choose your export size up to 1024px.",
    },
    {
      title: "Download PNG or SVG",
      detail:
        "Click Generate QR Code, verify the live preview, and save as PNG or SVG.",
    },
  ],
  benefits: [
    "Static QR codes that never expire and contain zero third-party tracking",
    "Dedicated Wi-Fi QR mode lets guests join your network by scanning",
    "Exports both high-DPI PNG (up to 1024×1024) and print-ready vector SVG",
    "Real-time preview updates instantly as you type or adjust colors",
  ],
  privacyText:
    "Your Wi-Fi passwords, private URLs, and text are encoded locally in your browser using JavaScript. Nothing is ever sent to a server or stored in a database.",
  faqs: [
    {
      question: "Do QR codes created here expire?",
      answer:
        "Never. Unlike dynamic QR generators that put a paid redirect link in between, our tool encodes your exact URL or Wi-Fi data directly into the QR pattern.",
    },
    {
      question: "Should I download PNG or SVG for printing?",
      answer:
        "For flyers, posters, and business cards, SVG is ideal because it is a vector format that scales to any print size without pixelation. For web and social media, PNG is ready to use.",
    },
    {
      question: "How do I make sure my custom-colored QR code scans reliably?",
      answer:
        "Always keep strong contrast between the foreground and background — a dark foreground on a light background scans fastest on all phone cameras.",
    },
  ],
};

export default function QrCodeGeneratorPage() {
  return (
    <ToolPageShell
      slug="qr-code-generator"
      title="Custom QR Code Generator"
      subtitle="Create custom-colored QR codes for URLs, text, or Wi-Fi credentials with PNG & SVG export."
      category="Creator"
      seo={SEO_CONTENT}
    >
      <QrCodeGeneratorTool />
    </ToolPageShell>
  );
}
