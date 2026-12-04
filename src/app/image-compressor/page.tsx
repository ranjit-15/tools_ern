import type { Metadata } from "next";
import { ToolPageShell, type ToolSeoContent } from "@/components/ToolPageShell";
import { ImageCompressorTool } from "@/components/tools/ImageCompressorTool";

export const metadata: Metadata = {
  title: "Bulk Image Compressor — Shrink JPG, PNG & WebP Online",
  description:
    "Compress images up to 80% smaller in your browser. Choose Under 50KB, Under 100KB, or Balanced presets and see exact file size savings.",
  alternates: { canonical: "/image-compressor/" },
};

const SEO_CONTENT: ToolSeoContent = {
  overviewParagraphs: [
    "Large, unoptimized images slow down websites, hurt Core Web Vitals, and frequently exceed upload limits on job portals, government forms, and email clients. Our Bulk Image Compressor shrinks your photos and graphics directly inside your browser while showing the exact before-and-after file size and percentage saved.",
    "Need to hit a strict upload cap? Use our one-click Under 50KB or Under 100KB target presets — our client-side binary-search optimizer automatically dials in the ideal quality and dimensions to meet your size target without manual trial and error. You can also switch to the custom quality slider for full manual control.",
  ],
  howToSteps: [
    {
      title: "Add Your Images",
      detail:
        "Drag and drop one or more JPG, PNG, or WebP files into the compressor workspace.",
    },
    {
      title: "Select Preset or Quality",
      detail:
        "Pick Under 50KB, Under 100KB, Balanced, or drag the custom quality slider.",
    },
    {
      title: "Compress & Save",
      detail:
        "Click Compress Now to view exact KB savings and download individually or as a ZIP.",
    },
  ],
  benefits: [
    "Smart target-size presets (Under 50KB and Under 100KB) for strict upload forms",
    "Instant side-by-side comparison of original size, new size, and % saved",
    "Bulk compression with one-click ZIP download for multiple files",
    "Improves website load speed and Lighthouse performance scores",
  ],
  privacyText:
    "Your photos never leave your computer or phone. All compression runs locally using browser Canvas APIs, ensuring complete privacy for IDs, documents, and client photography.",
  faqs: [
    {
      question: "How does the Under 50KB preset work?",
      answer:
        "The compressor runs a fast binary search across JPEG quality levels in your browser, and if needed, gently scales down oversized dimensions until the output file is under 50KB.",
    },
    {
      question: "Will compressing my images make them blurry?",
      answer:
        "With the Balanced (80% quality) preset, visual differences are nearly invisible to the human eye while file sizes typically drop by 50% to 75%.",
    },
    {
      question: "Can I compress multiple images at the same time?",
      answer:
        "Yes! Drop as many images as you need, click Compress Now once, and use Download All ZIP to save all compressed files together.",
    },
  ],
};

export default function ImageCompressorPage() {
  return (
    <ToolPageShell
      slug="image-compressor"
      title="Bulk Image Compressor"
      subtitle="Reduce image file size with Under 50KB / 100KB presets and exact percentage saved."
      category="Image"
      seo={SEO_CONTENT}
    >
      <ImageCompressorTool />
    </ToolPageShell>
  );
}
