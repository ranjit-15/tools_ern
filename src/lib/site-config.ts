export interface ToolInfo {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  description: string;
  category: "Image" | "Creator" | "Text";
  badge: string;
}

export const SITE_CONFIG = {
  name: "Toolsern",
  tagline: "Free Online Image & Creator Utilities",
  description:
    "100% Free, Private, Browser-Based Online Tools — Your files never leave your device. Convert WebP to PNG, compress images, resize for social media, extract YouTube thumbnails, generate QR codes, and create fancy Unicode text.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://toolsern.vercel.app",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@toolsern.vercel.app",
};

export const TOOLS: ToolInfo[] = [
  {
    slug: "webp-to-png",
    href: "/webp-to-png/",
    title: "WebP to PNG & JPG Converter",
    shortTitle: "WebP Converter",
    description:
      "Batch convert WebP, PNG, and JPG images in your browser with custom quality control and instant ZIP download.",
    category: "Image",
    badge: "Batch + ZIP",
  },
  {
    slug: "image-compressor",
    href: "/image-compressor/",
    title: "Bulk Image Compressor",
    shortTitle: "Image Compressor",
    description:
      "Shrink image file sizes up to 80% with target size presets (Under 50KB, Under 100KB) and exact savings stats.",
    category: "Image",
    badge: "Target KB",
  },
  {
    slug: "image-resizer",
    href: "/image-resizer/",
    title: "Social Media & Custom Image Resizer",
    shortTitle: "Image Resizer",
    description:
      "Resize images with aspect-ratio lock or one-click presets for Instagram, YouTube, X/Twitter, and Favicons.",
    category: "Image",
    badge: "Presets",
  },
  {
    slug: "youtube-thumbnail-downloader",
    href: "/youtube-thumbnail-downloader/",
    title: "YouTube Thumbnail Extractor",
    shortTitle: "YT Thumbnails",
    description:
      "Extract and download HD (1280x720), SD, and HQ thumbnails from any YouTube video, Short, or share link.",
    category: "Creator",
    badge: "HD 1080p/720p",
  },
  {
    slug: "qr-code-generator",
    href: "/qr-code-generator/",
    title: "Custom QR Code Generator",
    shortTitle: "QR Generator",
    description:
      "Create custom-colored QR codes for URLs, plain text, or Wi-Fi credentials with instant PNG and SVG downloads.",
    category: "Creator",
    badge: "PNG + SVG",
  },
  {
    slug: "fancy-text-generator",
    href: "/fancy-text-generator/",
    title: "Stylish Font & Invisible Text Generator",
    shortTitle: "Fancy Text",
    description:
      "Transform plain text into 15+ Unicode social media fonts plus a 1-click invisible character for bios and usernames.",
    category: "Text",
    badge: "15+ Styles",
  },
];
