import type { Metadata } from "next";
import { ToolPageShell, type ToolSeoContent } from "@/components/ToolPageShell";
import { ImageResizerTool } from "@/components/tools/ImageResizerTool";

export const metadata: Metadata = {
  title: "Social Media & Custom Image Resizer — Free Online Tool",
  description:
    "Resize images to exact pixel dimensions with aspect-ratio lock or one-click presets for Instagram, YouTube thumbnails, Twitter/X headers, and 32x32 favicons.",
  alternates: { canonical: "/image-resizer/" },
};

const SEO_CONTENT: ToolSeoContent = {
  overviewParagraphs: [
    "Every social network and website platform demands different image dimensions. Uploading the wrong aspect ratio leads to awkward automatic cropping or blurry upscaling. Our Social Media & Custom Image Resizer lets you set exact pixel widths and heights with an optional aspect-ratio lock so your visuals never look stretched.",
    "For creators in a hurry, one-click presets automatically configure exact dimensions for Instagram Posts (1080x1080), YouTube Thumbnails (1280x720), Twitter/X Headers (1500x500), and Website Favicons (32x32). Preview your resized image immediately and download it in high quality.",
  ],
  howToSteps: [
    {
      title: "Upload an Image",
      detail:
        "Drop any PNG, JPG, or WebP file into the resizer to read its original dimensions.",
    },
    {
      title: "Set Size or Preset",
      detail:
        "Enter custom width/height with aspect-ratio lock or click a social media preset.",
    },
    {
      title: "Resize & Download",
      detail:
        "Click Resize Image to generate a crisp preview, then click Download to save.",
    },
  ],
  benefits: [
    "One-click presets for Instagram, YouTube, Twitter/X, and 32x32 Favicons",
    "Smart aspect-ratio lock prevents accidental image stretching or distortion",
    "High-quality browser bicubic smoothing via HTML5 Canvas",
    "Instant visual preview before downloading the final file",
  ],
  privacyText:
    "All resizing calculations and pixel rendering occur strictly inside your browser. No image is ever uploaded to a cloud server or retained after you leave the page.",
  faqs: [
    {
      question: "What does the aspect-ratio lock do?",
      answer:
        "When Locked is active, changing either the width or height automatically calculates the matching dimension to preserve your image's original proportions.",
    },
    {
      question: "What is the best size for a YouTube thumbnail?",
      answer:
        "YouTube recommends 1280 × 720 pixels (16:9 aspect ratio), which you can apply in one click using our YouTube Thumbnail preset.",
    },
    {
      question: "Does resizing preserve PNG transparency?",
      answer:
        "Yes, if you upload a PNG image, the resized output is exported as a PNG with transparency intact.",
    },
  ],
};

export default function ImageResizerPage() {
  return (
    <ToolPageShell
      slug="image-resizer"
      title="Social Media & Custom Image Resizer"
      subtitle="Resize images to exact pixel dimensions with aspect-ratio lock and social media presets."
      category="Image"
      seo={SEO_CONTENT}
    >
      <ImageResizerTool />
    </ToolPageShell>
  );
}
