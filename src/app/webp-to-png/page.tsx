import type { Metadata } from "next";
import { ToolPageShell, type ToolSeoContent } from "@/components/ToolPageShell";
import { WebpConverterTool } from "@/components/tools/WebpConverterTool";

export const metadata: Metadata = {
  title: "WebP to PNG & JPG Converter — Free Batch Browser Tool",
  description:
    "Convert WebP images to PNG, JPG, or WebP in batches directly in your browser. Adjust quality, preserve transparency, and download all files as a ZIP.",
  alternates: { canonical: "/webp-to-png/" },
};

const SEO_CONTENT: ToolSeoContent = {
  overviewParagraphs: [
    "Modern websites frequently serve images in the WebP format because of its small file size, but many desktop editors, older CMS platforms, and social scheduling tools still require standard PNG or JPG files. Our free WebP to PNG & JPG Converter transforms your images instantly inside your browser using the HTML5 Canvas API — no server upload queue and no file limits.",
    "Whether you are converting a single downloaded graphic or batch-processing dozens of product photos, you can choose between lossless PNG (preserving transparent backgrounds), adjustable-quality JPG (with clean white background fill), or re-encoded WebP. Once converted, download files individually or bundle everything into a single ZIP archive with one click.",
  ],
  howToSteps: [
    {
      title: "Drop Your Images",
      detail:
        "Drag and drop one or multiple WebP, PNG, or JPG files into the upload box above.",
    },
    {
      title: "Pick Format & Quality",
      detail:
        "Select PNG, JPG, or WEBP and fine-tune the compression quality slider from 10% to 100%.",
    },
    {
      title: "Convert & Download",
      detail:
        "Click Convert Images, then save files individually or click Download All as ZIP.",
    },
  ],
  benefits: [
    "Batch convert multiple WebP files simultaneously without waiting for uploads",
    "Preserves alpha transparency when exporting to PNG format",
    "One-click ZIP archive bundling powered by client-side JSZip",
    "Works offline once loaded and requires zero account registration",
  ],
  privacyText:
    "Every pixel is decoded and re-encoded locally inside your browser memory using HTML5 Canvas. Your images are never transmitted to any external server, making this tool safe for confidential design assets and personal photos.",
  faqs: [
    {
      question: "Does converting WebP to PNG keep transparent backgrounds?",
      answer:
        "Yes. When you select PNG as your output format, the alpha channel from your original WebP or PNG image is preserved cleanly.",
    },
    {
      question: "How many images can I convert at once?",
      answer:
        "Because processing happens on your own device, there is no artificial server limit. You can convert dozens of images in a single batch and download them together as a ZIP file.",
    },
    {
      question: "Are my converted images stored anywhere?",
      answer:
        "No. All conversions run 100% in your browser's memory and are discarded as soon as you close or refresh the page.",
    },
  ],
};

export default function WebpToPngPage() {
  return (
    <ToolPageShell
      slug="webp-to-png"
      title="WebP to PNG & JPG Converter"
      subtitle="Batch convert WebP, PNG, and JPG images locally with custom quality and instant ZIP download."
      category="Image"
      seo={SEO_CONTENT}
    >
      <WebpConverterTool />
    </ToolPageShell>
  );
}
