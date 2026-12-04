# Toolsern deployment and Adsterra setup

## Vercel deployment

The production site URL is `https://toolsern.vercel.app`. This app uses Next.js static export (`output: "export"`). Connect the GitHub repository to Vercel with the **Next.js** framework preset and use:

- Build command: `npm run build`
- Output directory: `out` (set this only if Vercel does not detect the static export automatically)
- Environment variable: `NEXT_PUBLIC_SITE_URL=https://toolsern.vercel.app`
- Environment variable: `NEXT_PUBLIC_CONTACT_EMAIL` = an email address you monitor

Deploy the `main` branch. Vercel will rebuild when new commits are pushed. Canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt` are generated from `NEXT_PUBLIC_SITE_URL`.

Enable **Web Analytics** in the Vercel project dashboard to start receiving analytics data; the `Analytics` component is included in the root layout.

## Adsterra ad units

The supplied publisher codes are installed in `src/components/AdSlot.tsx` and `src/app/layout.tsx`:

- Popunder runs once per page from the document head.
- Social Bar runs once per page near the end of the document body.
- Native Banner runs below each tool workspace and on the homepage.
- Banner zones are placed in the top banner (728x90), mobile banner (320x50), wide banner (468x60), and tool sidebar (300x250, 160x300, and 160x600) slots.
- The Smartlink is shown in tool sidebars as a clearly labeled sponsored link.

Adult inventory is controlled in Adsterra's publisher/site settings. Enable **Show adult ads** there only if appropriate for your audience. It is not a separate script format. Follow Adsterra's publisher terms and applicable regional rules, including any required notices or age controls.

After deployment, verify each zone on desktop and mobile using Adsterra's dashboard. Keep the reserved slot sizes so ads do not cause large layout shifts.

## Project notes

- All nine tools are statically exported; text and image processing runs in the visitor's browser.
- YouTube thumbnail previews are fetched from YouTube's image host.
- Sitemap and robots.txt are generated during the Next.js build.
- Ad placements remain placeholders until publisher snippets and zone details are configured.
