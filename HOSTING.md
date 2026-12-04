# Toolsern deployment and Adsterra setup

## Vercel deployment

The production site URL is `https://toolsern.vercel.app`. This app uses Next.js static export (`output: "export"`). Connect the GitHub repository to Vercel with the **Next.js** framework preset and use:

- Build command: `npm run build`
- Output directory: `out` (set this only if Vercel does not detect the static export automatically)
- Environment variable: `NEXT_PUBLIC_SITE_URL=https://toolsern.vercel.app`
- Environment variable: `NEXT_PUBLIC_CONTACT_EMAIL` = an email address you monitor

Deploy the `main` branch. Vercel will rebuild when new commits are pushed. Canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt` are generated from `NEXT_PUBLIC_SITE_URL`.

## Adsterra ad units

The source includes reserved placements, but no ads are live until publisher code from the Adsterra dashboard is added. Keep the exact code and zone IDs supplied for your approved domain; snippets are account-specific and cannot be safely fabricated.

- **Banner:** paste the responsive banner zone code into `AdSlot` placements marked `top-banner` (`src/components/AdSlot.tsx`). These appear on the homepage and tool pages.
- **Native Banner:** paste the native zone code into the `action-native` placements. These appear below each tool workspace and on the homepage.
- **Popunder:** add the Popunder script from Adsterra to the marked Popunder location in `src/app/layout.tsx`.
- **Social Bar:** add the Social Bar script from Adsterra to the marked Social Bar location in `src/app/layout.tsx`.
- **Smartlink:** the tool sidebars contain a clearly labeled sponsored link when `NEXT_PUBLIC_ADSTERRA_SMARTLINK_URL` is set to the exact Smartlink URL from your dashboard.
- **Adult ads:** enable **Show adult ads** in Adsterra's publisher/site ad settings if that is appropriate for your audience. This is an account-side inventory setting, not a separate script format.

After adding code, rebuild and inspect the deployed pages on desktop and mobile. Keep the reserved slot heights so ads do not cause large layout shifts. Follow Adsterra's publisher terms and applicable regional rules, including any required notices or age controls.

## Project notes

- All six tools are statically exported; image processing runs in the visitor's browser.
- YouTube thumbnail previews are fetched from YouTube's image host.
- Sitemap and robots.txt are generated during the Next.js build.
- Ad placements remain placeholders until publisher snippets and zone details are configured.
