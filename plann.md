Build a complete, high-performance, multi-page "Free Online Image & Creator Utilities" web application optimized for static hosting (Cloudflare Pages) and ad monetization (Adsterra).

### 1. Tech Stack & Architecture
- **Framework:** Next.js (App Router) configured with `output: 'export'` for 100% static HTML/CSS/JS generation, OR Astro with Tailwind CSS (choose whichever gives the fastest static build and cleanest SEO metadata).
- **Client-Side Processing Only:** ZERO backend API routes or server uploads. All file processing must happen 100% inside the user's browser using HTML5 Canvas, FileReader, Blob APIs, and lightweight client-side libraries (`jszip` for bulk downloads, `qrcode` for QR generation).
- **Styling:** Tailwind CSS with a clean, fast, modern, mobile-first utility UI (high contrast, dark/light mode toggle, crisp card layouts, minimal visual clutter so interactive tools stand out immediately).

### 2. Core Pages & Functional Tools to Build
Create a shared responsive layout with a clean Navbar (linking to all tools + "All Tools" dropdown), Footer (with Privacy Policy, Terms of Service, Contact, and About pages—required for ad network approval), and dedicated SEO-optimized routes for each of these **6 working tools**:

1. **`/` (Homepage):**
   - Hero section explaining "100% Free, Private, Browser-Based Online Tools — Your files never leave your device."
   - Search/filter bar and a clean grid of tool cards linking to all 6 tools.
2. **`/webp-to-png` (WebP to PNG & JPG Converter):**
   - Drag-and-drop multi-file uploader supporting batch conversion.
   - Format selector (`PNG`, `JPG`, `WEBP`) and quality slider (10%–100%).
   - Individual download buttons + "Download All as ZIP" button.
3. **`/image-compressor` (Bulk Image Compressor):**
   - Drag-and-drop image compressor showing original file size, compressed file size, and exact % saved.
   - Target file size presets (e.g., "Under 50KB", "Under 100KB", "Balanced") + custom quality slider.
4. **`/image-resizer` (Social Media & Custom Image Resizer):**
   - Custom width/height inputs with aspect-ratio lock + one-click presets (Instagram Post, YouTube Thumbnail, Twitter/X Header, Favicon 32x32).
5. **`/youtube-thumbnail-downloader` (YouTube Thumbnail Extractor):**
   - Input field for any YouTube video URL (supports `youtube.com/watch?v=`, `youtu.be/`, and `shorts/`).
   - Extracts and previews HD (`maxresdefault`), SD (`sddefault`), and HQ (`hqdefault`) thumbnails with instant one-click download buttons.
6. **`/qr-code-generator` (Custom QR Code Generator):**
   - Real-time QR code generator for URLs, text, or Wi-Fi credentials with foreground/background color pickers, size selector, and PNG/SVG download buttons.
7. **`/fancy-text-generator` (Stylish Font & Invisible Text Generator):**
   - Live text input that converts plain text into 15+ Unicode social media styles (bold, italic, monospace, bubble, gothic, strikethrough) plus a 1-click "Copy Invisible Character" button, each with instant copy-to-clipboard feedback.

### 3. Adsterra Monetization & UX Layout Rules
Every single tool page MUST follow this exact conversion-optimized structure:
- **Above the Fold:** Tool title, 1-line description, and the interactive tool workspace immediately visible without scrolling.
- **Two-Step Engagement Flow:** Require a clear primary action button (e.g., "Convert Images", "Compress Now", "Get Thumbnails") followed by a clearly styled "Download" button so users have natural interaction points.
- **Dedicated Adsterra Placeholder Containers:** Create a reusable `<AdSlot id="..." format="..." />` component with clean `min-height` reservations (to prevent Cumulative Layout Shift) and clear HTML comments showing where to paste Adsterra scripts:
  - Slot 1 (`top-banner`): 728x90 desktop / 320x50 mobile banner above the tool box.
  - Slot 2 (`action-native`): Native banner container placed directly beneath the primary Convert/Download output area.
  - Slot 3 (`sidebar-box`): 300x250 sticky rectangle on desktop viewports.
  - Global script placeholder in the root layout head/body for Adsterra **Social Bar** and **Popunder** scripts.
- **SEO Content & FAQ Section (Below the Tool):** Each tool page must include 300+ words of unique, helpful "How to Use" steps, key benefits, privacy guarantee, and an interactive 3-question FAQ accordion with valid JSON-LD `FAQPage` and `WebApplication` schema markup.

### 4. SEO, Performance & Deliverables
- Generate dynamic `<title>`, `<meta name="description">`, OpenGraph tags, and canonical URLs for every route.
- Auto-generate `sitemap.xml` and `robots.txt` on build.
- Ensure 95+ Lighthouse Performance and SEO scores.
- After generating the codebase, run the local dev server/build check to verify zero TypeScript or build errors, and provide a brief summary of where to paste the Adsterra ad codes before deploying to Cloudflare Pages.